import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

import { BootstrapError, bootstrapDatabases, type Databases } from './bootstrap';

type State =
  | { status: 'loading' }
  | { status: 'ready'; dbs: Databases }
  | { status: 'error'; code: string; message: string };

type ContextValue = { dbs: Databases; reload: (forceReinstall?: boolean) => void };

const DatabaseContext = createContext<ContextValue | null>(null);

type Props = {
  children: ReactNode;
  renderLoading: () => ReactNode;
  renderError: (error: { code: string; message: string; retry: () => void }) => ReactNode;
};

export function DatabaseProvider({ children, renderLoading, renderError }: Props) {
  const [request, setRequest] = useState({ id: 0, force: false });
  const [state, setState] = useState<State>({ status: 'loading' });

  useEffect(() => {
    let cancelled = false;
    bootstrapDatabases({ forceReinstall: request.force }).then(
      (dbs) => {
        if (!cancelled) setState({ status: 'ready', dbs });
      },
      (e: unknown) => {
        if (cancelled) return;
        const code = e instanceof BootstrapError ? e.code : 'E-UNKNOWN';
        setState({ status: 'error', code, message: e instanceof Error ? e.message : String(e) });
      },
    );
    return () => {
      cancelled = true;
    };
  }, [request]);

  const reload = async (forceReinstall: boolean) => {
    if (state.status === 'ready' && forceReinstall) {
      // Đóng kết nối cũ trước khi ghi đè file content.db.
      await state.dbs.content.closeAsync().catch(() => undefined);
    }
    setState({ status: 'loading' });
    setRequest((r) => ({ id: r.id + 1, force: forceReinstall }));
  };

  if (state.status === 'loading') return renderLoading();
  if (state.status === 'error') {
    return renderError({
      code: state.code,
      message: state.message,
      retry: () => void reload(true),
    });
  }
  return (
    <DatabaseContext.Provider value={{ dbs: state.dbs, reload: (f = false) => void reload(f) }}>
      {children}
    </DatabaseContext.Provider>
  );
}

export function useDatabases(): ContextValue {
  const ctx = useContext(DatabaseContext);
  if (!ctx) throw new Error('useDatabases() phải nằm trong <DatabaseProvider>');
  return ctx;
}

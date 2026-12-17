import { useEffect, useState, type DependencyList } from 'react';

type State<T> = { deps: DependencyList; data?: T; error?: unknown };

function sameDeps(a: DependencyList, b: DependencyList) {
  return a.length === b.length && a.every((v, i) => Object.is(v, b[i]));
}

/**
 * Chạy hàm bất đồng bộ khi deps đổi; bỏ qua kết quả cũ (race-safe).
 * `loading` được suy ra (kết quả hiện có thuộc về deps khác) nên không cần setState đồng bộ trong effect.
 */
export function useAsync<T>(fn: () => Promise<T>, deps: DependencyList) {
  const [state, setState] = useState<State<T> | null>(null);

  useEffect(() => {
    let cancelled = false;
    fn().then(
      (data) => {
        if (!cancelled) setState({ deps, data });
      },
      (error: unknown) => {
        if (!cancelled) setState({ deps, error });
      },
    );
    return () => {
      cancelled = true;
    };
    // deps do nơi gọi cung cấp — giống chữ ký của useEffect.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  const fresh = state !== null && sameDeps(state.deps, deps);
  return {
    data: fresh ? state.data : undefined,
    error: fresh ? state.error : undefined,
    loading: !fresh,
  };
}

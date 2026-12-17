import { Share } from 'react-native';

import { vi } from '@/strings/vi';
import { buildShareText } from '@/utils/shareText';

/** Mở bảng chia sẻ hệ thống với nội dung theo mẫu FR-10.1. */
export function shareContent(input: {
  heading: string;
  body: string | null;
  sourceTitle: string;
  sourceNumber?: string | null;
}): void {
  const message = buildShareText({ ...input, appName: vi.reader.sharedFrom });
  void Share.share({ message }).catch(() => undefined);
}

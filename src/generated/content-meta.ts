// Gói nội dung đóng gói sẵn. Chỉ sửa khi thay đổi assets/db/content.db (docs/05 §6).

/**
 * Phiên bản nội dung, hiển thị ở Cài đặt. Phải bằng meta.content_version trong content.db;
 * khác bản đã cài trên máy thì app ghi đè content.db khi khởi động.
 */
export const CONTENT_VERSION = '1.0';

// eslint-disable-next-line @typescript-eslint/no-require-imports
export const CONTENT_DB_ASSET: number = require('../../assets/db/content.db');

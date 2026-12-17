import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';

/** Theo cài đặt "Giảm chuyển động" của hệ thống, cập nhật khi người dùng đổi (CR-08). */
export function useReduceMotion(): boolean {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    let alive = true;
    AccessibilityInfo.isReduceMotionEnabled().then((v) => {
      if (alive) setReduce(v);
    });
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduce);
    return () => {
      alive = false;
      sub.remove();
    };
  }, []);
  return reduce;
}

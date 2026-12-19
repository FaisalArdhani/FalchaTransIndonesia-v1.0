import { useEffect } from 'react';

let lockCount = 0;
let originalOverflow = '';

export function useBodyScrollLock(active = true) {
  useEffect(() => {
    if (!active) return undefined;

    if (lockCount === 0) {
      originalOverflow = document.body.style.overflow;
    }

    lockCount += 1;
    document.body.style.overflow = 'hidden';

    return () => {
      lockCount = Math.max(0, lockCount - 1);
      if (lockCount === 0) {
        document.body.style.overflow = originalOverflow;
      }
    };
  }, [active]);
}

import { useCallback, useEffect, useRef, useState } from 'react';

/* Page-flip animation: flip(n, done) shows n pages, then calls `done`*/
/* A new flip cancels the previous one (last click wins); the timer is also cleared on unmount*/
export default function useFlip() {
  const [leaves, setLeaves] = useState(0);
  const timer = useRef(null);

  const flip = useCallback((n, done) => {
    clearTimeout(timer.current);
    setLeaves(n);
    timer.current = setTimeout(() => {
      setLeaves(0);
      done?.();
    }, 350 + n * 300);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);
  return [leaves, flip];
}

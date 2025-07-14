import { useState, useEffect, useCallback } from 'react';

interface UseInfiniteScrollOptions {
  threshold?: number;
  rootMargin?: string;
  enabled?: boolean;
}

export function useInfiniteScroll(
  callback: () => void,
  options: UseInfiniteScrollOptions = {},
): [React.RefObject<HTMLDivElement>, boolean] {
  const { threshold = 0.1, rootMargin = '0px', enabled = true } = options;
  const [isFetching, setIsFetching] = useState(false);
  const [targetRef, setTargetRef] = useState<HTMLDivElement | null>(null);

  const handleIntersection = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      const target = entries[0];
      if (target.isIntersecting && enabled && !isFetching) {
        setIsFetching(true);
        callback();
      }
    },
    [callback, enabled, isFetching],
  );

  useEffect(() => {
    if (!targetRef || !enabled) return;

    const observer = new IntersectionObserver(handleIntersection, {
      threshold,
      rootMargin,
    });

    observer.observe(targetRef);

    return () => {
      observer.disconnect();
    };
  }, [targetRef, handleIntersection, threshold, rootMargin, enabled]);

  const ref = useCallback((node: HTMLDivElement) => {
    setTargetRef(node);
  }, []);

  const resetFetching = useCallback(() => {
    setIsFetching(false);
  }, []);

  // Return ref and reset function
  return [{ current: targetRef } as React.RefObject<HTMLDivElement>, isFetching];
}

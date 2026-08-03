import { useEffect } from 'react';

/**
 * Custom hook that calls `handler` whenever the given `key` is pressed.
 * Used by the Modal component to close on "Escape".
 *
 * @param {string} key - e.g. 'Escape'
 * @param {(event: KeyboardEvent) => void} handler
 */
export function useKeydown(key, handler) {
  useEffect(() => {
    function listener(event) {
      if (event.key === key) {
        handler(event);
      }
    }

    window.addEventListener('keydown', listener);

    return () => {
      window.removeEventListener('keydown', listener);
    };
  }, [key, handler]);
}

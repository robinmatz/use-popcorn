import { useEffect } from "react";

export function useKey(key, handlerFunction) {
  useEffect(() => {
    const callback = (e) => {
      if (e.code === key) {
        handlerFunction();
      }
    };
    document.addEventListener("keydown", callback);
    return () => document.removeEventListener("keydown", callback);
  }, [handlerFunction, key]);

}
import { useCallback, useState } from "react";

export function Toggle({ initial = false, render, onChange }) {
  const [on, setOn] = useState(initial);

  const toggle = useCallback(() => {
    setOn((prev) => {
      const next = !prev;
      onChange?.(next);
      return next;
    });
  }, [onChange]);

  return render(on, toggle);
}

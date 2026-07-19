import { useCallback, useState } from "react";

/**
 * <Toggle> — a presentation-agnostic on/off state container.
 *
 * It knows nothing about hearts, dropdowns, or any other UI. It just
 * tracks a boolean and hands it to the caller via a render function:
 *
 *   <Toggle render={(on, toggle) => (
 *     <button onClick={toggle}>{on ? "Filled" : "Outline"}</button>
 *   )} />
 *
 * Used for two unrelated pieces of UI in this app: the wishlist/
 * product-details heart icon, and the Account Dropdown's expanded/
 * collapsed state.
 */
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

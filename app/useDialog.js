import { useLayoutEffect } from "react";

// Keep native focus trapping and Escape handling. Close before React removes
// the dialog, including when the card manager unmounts.
export default function useDialog(ref, active = true) {
  useLayoutEffect(() => {
    if (!active) return;
    const node = ref.current;
    const opener = document.activeElement;
    const root = document.documentElement;
    root.classList.add("dialog-open");
    try {
      node.showModal();
    } catch (error) {
      root.classList.remove("dialog-open");
      throw error;
    }
    return () => {
      root.classList.remove("dialog-open");
      if (node.open) node.close();
      // React may reset focus during unmount. Restore it after the commit
      // without moving the board or stealing focus from a new dialog.
      queueMicrotask(() => {
        if (opener?.isConnected && document.activeElement === document.body &&
            !document.querySelector("dialog[open]")) {
          opener.focus({ preventScroll: true });
        }
      });
    };
  }, [ref, active]);
}

import { useEffect, useRef, useState, useLayoutEffect } from "react";
import { createPortal } from "react-dom";

function Dropdown({ open, onClose, children, className = "", anchorRef }) {
  const dropdownRef = useRef(null);
  const [coords, setCoords] = useState(null);

  useLayoutEffect(() => {
    if (open && anchorRef?.current) {
      const rect = anchorRef.current.getBoundingClientRect();
      setCoords({
        top: rect.bottom + 8,
        right: window.innerWidth - rect.right,
      });
    }
  }, [open, anchorRef]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target) &&
        anchorRef?.current &&
        !anchorRef.current.contains(e.target)
      ) {
        onClose();
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose, anchorRef]);

  if (!open || !coords) return null;

  return createPortal(
    <div
      ref={dropdownRef}
      style={{ position: "fixed", top: coords.top, right: coords.right }}
      className={`w-48 p-2 border rounded-xl bg-white shadow-lg z-[9999] ${className}`}
    >
      {children}
    </div>,
    document.body
  );
}

export default Dropdown;
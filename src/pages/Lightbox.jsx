import { useEffect } from "react";

export default function Lightbox({ src, onClose }) {
  useEffect(() => {
    if (!src) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [src, onClose]);

  if (!src) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[rgba(30,5,8,.93)]" onClick={onClose} role="dialog" aria-modal="true">
      <img
        src={src}
        alt="Temple photo"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[86vh] max-w-[92vw] rounded-xl border-[3px] border-[#F2B544]"
      />
      <button type="button" aria-label="Close" onClick={onClose} className="absolute right-[22px] top-[14px] cursor-pointer border-0 bg-transparent text-[44px] text-[#FFE9B8]">×</button>
    </div>
  );
}
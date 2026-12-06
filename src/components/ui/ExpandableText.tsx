"use client";

import React, { useEffect, useRef, useState } from "react";

interface ExpandableTextProps {
  text: string;
  className?: string;
}

export function ExpandableText({ text, className = "" }: ExpandableTextProps) {
  const [expanded, setExpanded] = useState(false);
  const [hasOverflow, setHasOverflow] = useState(false);
  const textRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;

    const checkOverflow = () => {
      if (!el) return;
      // Comparamos altura real contra altura recortada a 3 líneas
      setHasOverflow(el.scrollHeight > el.clientHeight + 2);
    };

    checkOverflow();
    window.addEventListener("resize", checkOverflow);
    return () => window.removeEventListener("resize", checkOverflow);
  }, [text, expanded]);

  if (!text.trim()) return null;

  return (
    <div className={`relative text-[14px] leading-[1.45] text-black/90 ${className}`}>
      <div
        ref={textRef}
        className={`whitespace-pre-line break-words ${
          expanded ? "" : "line-clamp-3"
        }`}
      >
        {text}
      </div>
      {(hasOverflow || expanded) && (
        <div className="mt-1 flex justify-end">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="text-[14px] font-medium text-black/60 hover:text-[#0A66C2] hover:underline"
          >
            {expanded ? "ver menos" : "...ver más"}
          </button>
        </div>
      )}
    </div>
  );
}

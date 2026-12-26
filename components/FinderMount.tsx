"use client";

import { useEffect, useRef } from "react";

export default function FinderMount({ html, script }: { html: string; script: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const el = document.createElement("script");
    el.text = script;
    root.appendChild(el);
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const link = target?.closest?.('a[href="#"]');
      if (link) event.preventDefault();
    };
    root.addEventListener("click", onClick);
    return () => {
      root.removeEventListener("click", onClick);
      el.remove();
    };
  }, [script]);

  return <div ref={ref} className="finder-mount" dangerouslySetInnerHTML={{ __html: html }} />;
}

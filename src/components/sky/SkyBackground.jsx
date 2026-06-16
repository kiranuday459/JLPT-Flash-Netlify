import { useEffect, useRef } from "react";

export default function SkyBackground() {
  const layerRef = useRef(null);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;
    layer.innerHTML = "";
    for (let i = 0; i < 140; i++) {
      const s = document.createElement("div");
      s.className = "star";
      const sz = Math.random() * 3 + 1;
      s.style.cssText = `
        width:${sz}px;height:${sz}px;
        top:${Math.random() * 100}%;
        left:${Math.random() * 100}%;
        --dur:${(Math.random() * 4 + 2).toFixed(1)}s;
        --delay:-${(Math.random() * 6).toFixed(1)}s;
        opacity:${(Math.random() * 0.6 + 0.3).toFixed(2)};
      `;
      layer.appendChild(s);
    }
  }, []);

  return (
    <>
      <div className="sky-bg" />
      <div className="stars-layer" ref={layerRef} />
    </>
  );
}

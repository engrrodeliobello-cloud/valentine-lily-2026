"use client";

import { useEffect, useRef, useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("");
  const [dodges, setDodges] = useState(0);

  const boxRef = useRef<HTMLDivElement | null>(null);
  const noRef = useRef<HTMLButtonElement | null>(null);

  const moveNo = () => {
    const box = boxRef.current;
    const btn = noRef.current;
    if (!box || !btn) return;

    const boxRect = box.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();

    const maxX = boxRect.width - btnRect.width;
    const maxY = boxRect.height - btnRect.height;

    const x = Math.random() * Math.max(0, maxX);
    const y = Math.random() * Math.max(0, maxY);

    btn.style.left = `${x}px`;
    btn.style.top = `${y}px`;

    setDodges((d) => d + 1);
  };

  // Put No button in a reasonable starting position after first render
  useEffect(() => {
    moveNo();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#FADADD] to-[#FFF7ED] p-6">
        <div className="w-full max-w-xl rounded-2xl bg-white shadow-xl p-8 text-center">
          <div className="text-6xl mb-3">🦆❤️</div>
          <h1 className="text-3xl font-semibold text-[#2E2E2E]">
            <span className="text-[#F48FB1]">Kyla Marie Ascura</span>,
            will you be my Valentine?
          </h1>

          <p className="text-zinc-500 mt-2">Click “Yes” 😌</p>

          {/* Buttons area */}
          <div
              ref={boxRef}
              className="relative mt-8 h-24 flex items-center justify-center"
              onMouseMove={(e) => {
                const btn = noRef.current;
                if (!btn) return;

                const r = btn.getBoundingClientRect();
                const cx = r.left + r.width / 2;
                const cy = r.top + r.height / 2;

                const dx = e.clientX - cx;
                const dy = e.clientY - cy;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 90) moveNo(); // shy radius
              }}
          >
            <button
                className="px-6 py-3 rounded-full font-bold bg-[#F48FB1] text-white hover:brightness-110 active:scale-95 transition"
                onClick={() => {
                  setMessage("AYOWN!! 💖 I'll see you on Valentines baby 😘");
                }}
            >
              Yes
            </button>

            <button
                ref={noRef}
                className="px-6 py-3 rounded-full font-bold bg-[#F3F4F6] text-[#2E2E2E] hover:bg-[#EDEDED] transition absolute"
                onMouseEnter={moveNo}
                onClick={moveNo} // if they somehow click, still moves 😈
                style={{ left: 0, top: 0 }}
            >
              No
            </button>
          </div>

          <p className="text-sm text-zinc-500 mt-3">
            “No” seems to be not an answer 😈 {dodges > 0 ? `(dodged ${dodges}x)` : ""}
          </p>

          {message && (
              <p className="mt-5 text-lg font-bold text-pink-600">{message}</p>
          )}
        </div>
      </div>
  );
}

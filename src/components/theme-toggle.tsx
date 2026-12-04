"use client";

import { useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";

type Theme = "dark" | "light";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");
  const pullStartY = useRef<number | null>(null);
  const pulled = useRef(false);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    if (savedTheme === "light" || savedTheme === "dark") {
      setTheme(savedTheme);
      document.documentElement.dataset.theme = savedTheme;
    }
  }, []);

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("portfolio-theme", nextTheme);
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLButtonElement>) {
    pullStartY.current = event.clientY;
    pulled.current = false;
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLButtonElement>) {
    if (pullStartY.current === null || pulled.current) return;
    if (event.clientY - pullStartY.current >= 16) {
      pulled.current = true;
      pullStartY.current = null;
      toggleTheme();
    }
  }

  function handleClick() {
    if (pulled.current) {
      pulled.current = false;
      return;
    }
    toggleTheme();
  }

  return (
    <div className="absolute left-1/2 top-0 z-[70] h-20 w-12 -translate-x-1/2 lg:relative lg:left-auto lg:right-auto lg:top-auto lg:z-auto lg:translate-x-0" role="group" aria-label="Theme control">
      <div className="theme-cord-sway absolute left-1/2 top-0 h-[230px] w-12 -translate-x-1/2">
        <span aria-hidden="true" className="theme-cord-rope absolute left-1/2 top-0 h-[206px] w-[3px] -translate-x-1/2" />
        <button
          type="button"
          role="switch"
          aria-checked={theme === "light"}
          aria-label={`Pull to switch to ${theme === "dark" ? "light" : "dark"} mode`}
          title={`Pull to switch to ${theme === "dark" ? "light" : "dark"} mode`}
          onClick={handleClick}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={() => { pullStartY.current = null; }}
          onPointerCancel={() => { pullStartY.current = null; pulled.current = false; }}
          className="absolute left-1/2 top-[198px] flex h-9 w-9 -translate-x-1/2 touch-none items-center justify-center rounded-full border-2 border-[#E6A15C] bg-[#1B1510] text-[#E6A15C] shadow-[0_0_16px_#C77B3550] transition hover:bg-[#392216] active:scale-95"
        >
          {theme === "dark" ? (
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="1.8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M20.5 15.2A8.5 8.5 0 0 1 8.8 3.5 8.5 8.5 0 1 0 20.5 15.2Z" />
            </svg>
          ) : (
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="1.8">
              <circle cx="12" cy="12" r="4" />
              <path strokeLinecap="round" d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}

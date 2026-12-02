import React from "react";

interface MonogramProps {
  className?: string;
}

export function Monogram({ className = "h-7 w-7" }: MonogramProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo.svg"
      alt=""
      aria-hidden="true"
      className={`${className} select-none object-contain brightness-150 drop-shadow-[0_1px_4px_rgba(255,255,255,0.18)]`}
    />
  );
}

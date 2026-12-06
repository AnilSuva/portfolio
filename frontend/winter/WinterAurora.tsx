"use client";

import type { ReactNode } from "react";
import { WINTER_ENABLED } from "./config";
import { useWinter } from "./WinterProvider";

interface WinterAuroraProps {
  children?: ReactNode;
}

export default function WinterAurora({ children }: WinterAuroraProps) {
  const { isWinter } = useWinter();

  if (!WINTER_ENABLED || !isWinter) {
    return <>{children}</>;
  }

  return (
    <div
      className="winter-aurora-backdrop absolute inset-0 z-0 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      <div className="winter-aurora-layer winter-aurora-emerald" />
      <div className="winter-aurora-layer winter-aurora-sky" />
      <div className="winter-aurora-layer winter-aurora-indigo" />
    </div>
  );
}

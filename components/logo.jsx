"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import uvegLogo from "@/assets/LOGOUVEG.png";
import coachLogo from "@/assets/COACBLOCKCHAIN.png";

export default function Logos({
  layout = "row",        // "row" (uno al lado del otro) o "col" (apilados)
  maxWidth = 160,        // ancho máximo por logo (px), mantiene proporción
  gap = 16,              // espacio entre logos (px)
  leftSrc = uvegLogo,    // permite sustituir logos si quieres
  rightSrc = coachLogo,
  className = "",
  leftAlt = "Logo izquierdo",
  rightAlt = "Logo derecho",
}) {
  const isRow = layout === "row";

  return (
    <div
      className={cn("flex items-center", isRow ? "flex-row" : "flex-col", className)}
      style={{ gap }}
    >
      <Image
        src={leftSrc}
        alt={leftAlt}
        style={{ maxWidth, width: "25%", height: "auto" }}
        sizes={`${maxWidth}px`}
        priority={false}
      />
      <Image
        src={rightSrc}
        alt={rightAlt}
        style={{ maxWidth, width: "30%", height: "auto" }}
        sizes={`${maxWidth}px`}
        priority={false}
      />
    </div>
  );
}

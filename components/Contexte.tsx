"use client";

import { createContext, useContext } from "react";
import type { Medias } from "@/lib/medias";

export const MediasContext = createContext<Medias | null>(null);

export function useMedias(): Medias {
  const medias = useContext(MediasContext);
  if (!medias) throw new Error("useMedias doit être utilisé dans <Experience>");
  return medias;
}

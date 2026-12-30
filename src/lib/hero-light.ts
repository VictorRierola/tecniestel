"use client";
import { useSyncExternalStore } from "react";

/** Estado de la luz de la portada, compartido con la cabecera. */
let dark = false;
const listeners = new Set<() => void>();
export const setHeroDark = (value: boolean) => {
  dark = value;
  listeners.forEach((l) => l());
};
export const useHeroDark = () =>
  useSyncExternalStore((l) => { listeners.add(l); return () => listeners.delete(l); }, () => dark, () => false);

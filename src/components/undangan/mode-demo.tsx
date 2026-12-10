"use client";

import { createContext, useContext, type ReactNode } from "react";

const ModeDemo = createContext(false);

export function ModeDemoProvider({ demo, children }: { demo: boolean; children: ReactNode }) {
  return <ModeDemo.Provider value={demo}>{children}</ModeDemo.Provider>;
}

export function useModeDemo() {
  return useContext(ModeDemo);
}
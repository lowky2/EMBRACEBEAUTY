"use client";

import { useCursorSpin } from "@/hooks/use-cursor-spin";

interface CursorSpinWrapperProps {
  children: React.ReactNode;
}

export default function CursorSpinWrapper({ children }: CursorSpinWrapperProps) {
  useCursorSpin();
  return <>{children}</>;
}



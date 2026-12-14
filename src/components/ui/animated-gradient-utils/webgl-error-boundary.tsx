"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type WebGLErrorBoundaryProps = {
  children: React.ReactNode;
  fallback: React.ReactNode;
};

type WebGLErrorBoundaryState = {
  hasError: boolean;
};

export class WebGLErrorBoundary extends React.Component<
  WebGLErrorBoundaryProps,
  WebGLErrorBoundaryState
> {
  state: WebGLErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): WebGLErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error("[animated-gradient] WebGL error", error);
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export function WebGLFallback({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("absolute inset-0 overflow-hidden", className)}
      style={{
        background:
          "radial-gradient(120% 80% at 20% 10%, rgba(42, 155, 138, 0.35), transparent 55%), linear-gradient(145deg, #08090c 0%, #122a26 48%, #1a3d36 100%)",
      }}
    />
  );
}

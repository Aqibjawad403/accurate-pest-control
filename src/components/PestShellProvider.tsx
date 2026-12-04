"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import {
  getPestHref,
  getServiceHref,
  resolvePestSlug,
  resolveServiceSlug,
} from "@/data/pest-services";

export type PestShellSelection =
  | { mode: "pest"; pestIndex: number }
  | { mode: "type"; pestIndex: number; typeIndex: number }
  | { mode: "service"; serviceIndex: number };

type PestShellContextValue = {
  selection: PestShellSelection;
  softNavigate: (next: PestShellSelection) => void;
  openPest: (pestIndex: number) => void;
  openType: (pestIndex: number, typeIndex: number) => void;
  openService: (serviceIndex: number) => void;
};

const PestShellContext = createContext<PestShellContextValue | null>(null);

function selectionFromPathname(pathname: string): PestShellSelection | null {
  const slug = pathname.replace(/^\/+/, "").toLowerCase();
  if (!slug || slug === "services") return null;

  const pest = resolvePestSlug(slug);
  if (pest) {
    if (pest.typeIndex != null) {
      return {
        mode: "type",
        pestIndex: pest.pestIndex,
        typeIndex: pest.typeIndex,
      };
    }
    return { mode: "pest", pestIndex: pest.pestIndex };
  }

  const service = resolveServiceSlug(slug);
  if (service) {
    return { mode: "service", serviceIndex: service.serviceIndex };
  }

  return null;
}

function hrefFromSelection(selection: PestShellSelection): string {
  if (selection.mode === "service") {
    return getServiceHref(selection.serviceIndex);
  }
  if (selection.mode === "type") {
    return getPestHref(selection.pestIndex, selection.typeIndex);
  }
  return getPestHref(selection.pestIndex);
}

function sameSelection(
  a: PestShellSelection,
  b: PestShellSelection,
): boolean {
  if (a.mode !== b.mode) return false;
  if (a.mode === "service" && b.mode === "service") {
    return a.serviceIndex === b.serviceIndex;
  }
  if (a.mode === "pest" && b.mode === "pest") {
    return a.pestIndex === b.pestIndex;
  }
  if (a.mode === "type" && b.mode === "type") {
    return a.pestIndex === b.pestIndex && a.typeIndex === b.typeIndex;
  }
  return false;
}

export function PestShellProvider({
  children,
  initialPathname,
}: {
  children: ReactNode;
  initialPathname?: string;
}) {
  const pathname = usePathname() || initialPathname || "/ant";
  const [selection, setSelection] = useState<PestShellSelection>(() => {
    const path =
      typeof window !== "undefined" ? window.location.pathname : pathname;
    return (
      selectionFromPathname(path) ?? {
        mode: "pest",
        pestIndex: 0,
      }
    );
  });

  // Sync when Next actually navigates here (navbar, footer, direct links).
  // Ignore stale Next pathname while soft-nav keeps window.location ahead.
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.location.pathname !== pathname
    ) {
      return;
    }
    const fromPath = selectionFromPathname(pathname);
    if (!fromPath) return;
    setSelection((current) =>
      sameSelection(current, fromPath) ? current : fromPath,
    );
  }, [pathname]);

  // Browser back/forward after soft URL updates.
  useEffect(() => {
    const onPopState = () => {
      const fromPath = selectionFromPathname(window.location.pathname);
      if (!fromPath) return;
      setSelection(fromPath);
    };

    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const softNavigate = useCallback((next: PestShellSelection) => {
    setSelection((current) =>
      sameSelection(current, next) ? current : next,
    );

    const href = hrefFromSelection(next);
    if (window.location.pathname !== href) {
      window.history.pushState(
        { ...window.history.state, pestShell: href },
        "",
        href,
      );
    }
  }, []);

  const openPest = useCallback(
    (pestIndex: number) => {
      softNavigate({ mode: "pest", pestIndex });
    },
    [softNavigate],
  );

  const openType = useCallback(
    (pestIndex: number, typeIndex: number) => {
      softNavigate({ mode: "type", pestIndex, typeIndex });
    },
    [softNavigate],
  );

  const openService = useCallback(
    (serviceIndex: number) => {
      softNavigate({ mode: "service", serviceIndex });
    },
    [softNavigate],
  );

  const value = useMemo(
    () => ({
      selection,
      softNavigate,
      openPest,
      openType,
      openService,
    }),
    [selection, softNavigate, openPest, openType, openService],
  );

  return (
    <PestShellContext.Provider value={value}>
      {children}
    </PestShellContext.Provider>
  );
}

export function usePestShell() {
  const ctx = useContext(PestShellContext);
  if (!ctx) {
    throw new Error("usePestShell must be used within PestShellProvider");
  }
  return ctx;
}

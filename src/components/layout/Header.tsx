"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { appHref, mainNav, siteConfig } from "@/config/site";

function splitHref(href: string) {
  const [path, hash = ""] = href.split("#");
  return { path: path || "/", hash: hash ? `#${hash}` : "" };
}

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hash, setHash] = useState("");

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const syncHash = () => setHash(window.location.hash);
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMobileOpen(false);
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    function handleResize() {
      if (window.innerWidth >= 1280) setMobileOpen(false);
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isActive = (href: string) => {
    const { path, hash: targetHash } = splitHref(href);
    if (pathname !== path) return false;
    if (targetHash === "#inicio") return hash === "" || hash === "#inicio";
    if (targetHash) return hash === targetHash;
    return true;
  };

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/[0.07] glass-dark">
        <Container>
          <div className="flex h-[84px] items-center justify-between gap-6">
            <Logo tone="light" size="lg" />

            {/* Navegação desktop */}
            <nav aria-label="Navegação principal" className="hidden shrink-0 xl:block">
              <ul className="flex items-center gap-3">
                {mainNav.map((item) => {
                  const active = isActive(item.href);
                  const targetHash = splitHref(item.href).hash;
                  return (
                    <li key={item.label} className="relative">
                      <Link
                        href={item.href}
                        onClick={() => setHash(targetHash)}
                        className={`relative inline-flex whitespace-nowrap py-2 text-[0.83rem] font-medium tracking-[-0.01em] transition-colors duration-200 ${
                          active ? "text-white" : "text-mist-300 hover:text-white"
                        }`}
                        aria-current={
                          active
                            ? targetHash
                              ? "location"
                              : "page"
                            : undefined
                        }
                      >
                        {item.label}
                        {active && (
                          <span
                            aria-hidden="true"
                            className="absolute bottom-0 left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full bg-lime"
                          />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-3">
              <Link
                href={appHref}
                className="hidden h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-lime px-4 text-[0.8rem] font-semibold tracking-[-0.01em] text-ink shadow-[0_10px_28px_-12px_rgba(186,253,2,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-lime-300 sm:inline-flex"
              >
                Acessar SuperMei
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </Link>

              <button
                type="button"
                aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                onClick={() => setMobileOpen((value) => !value)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition-colors hover:border-lime/40 hover:text-lime xl:hidden"
              >
                {mobileOpen ? (
                  <X aria-hidden="true" className="size-5" />
                ) : (
                  <Menu aria-hidden="true" className="size-5" />
                )}
              </button>
            </div>
          </div>
        </Container>
      </header>

      {/* Menu mobile */}
      <div
        id="mobile-menu"
        className={`fixed inset-x-0 bottom-0 top-[84px] z-40 overflow-y-auto border-t border-white/[0.07] bg-ink-950/[0.98] backdrop-blur-xl transition-all duration-300 xl:hidden ${
          mobileOpen
            ? "visible translate-y-0 opacity-100"
            : "pointer-events-none invisible -translate-y-2 opacity-0"
        }`}
      >
        <Container className="flex min-h-full flex-col py-6">
          <nav aria-label="Navegação mobile">
            <ul className="divide-y divide-white/[0.07]">
              {mainNav.map((item) => {
                const active = isActive(item.href);
                const targetHash = splitHref(item.href).hash;
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onClick={() => {
                        setMobileOpen(false);
                        setHash(targetHash);
                      }}
                      aria-current={
                        active
                          ? targetHash
                            ? "location"
                            : "page"
                          : undefined
                      }
                      className={`flex items-center justify-between py-3.5 font-display text-[1.05rem] font-semibold tracking-[-0.02em] transition-colors ${
                        active ? "text-lime" : "text-white hover:text-lime"
                      }`}
                    >
                      {item.label}
                      {active && (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-lime"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-7 space-y-3 pb-8">
            <Link
              href={appHref}
              onClick={() => setMobileOpen(false)}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-lime text-sm font-semibold text-ink shadow-[0_12px_32px_-14px_rgba(186,253,2,0.7)] transition-colors hover:bg-lime-300"
            >
              Acessar SuperMei
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
            <p className="text-center text-[0.75rem] text-mist-500">
              {siteConfig.tagline}
            </p>
          </div>
        </Container>
      </div>
    </>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  ChevronDown,
  Handshake,
  Menu,
  ShoppingBag,
  Users,
  Wallet,
  X,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import {
  appHref,
  mainNav,
  platformNav,
  siteConfig,
  type AppIcon,
} from "@/config/site";

const platformIcons: Record<AppIcon, typeof Wallet> = {
  finance: Wallet,
  commercial: ShoppingBag,
  pro: Users,
  club: Handshake,
};

function isRouteActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  const cleanHref = href.split("#")[0];
  return pathname === cleanHref || pathname.startsWith(`${cleanHref}/`);
}

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [platformOpen, setPlatformOpen] = useState(false);
  const [mobilePlatformOpen, setMobilePlatformOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);

  const platformActive = platformNav.some((item) =>
    isRouteActive(pathname, item.href),
  );

  useEffect(() => {
    setMobileOpen(false);
    setPlatformOpen(false);
    setMobilePlatformOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!platformOpen) return;

    function handlePointerDown(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setPlatformOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setPlatformOpen(false);
        setMobileOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [platformOpen]);

  useEffect(() => {
    function handleResize() {
      if (window.innerWidth >= 1280) setMobileOpen(false);
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/[0.07] glass-dark">
        <Container>
        <div className="flex h-[84px] items-center justify-between gap-6">
          <Logo tone="light" size="lg" />

          {/* Navegação desktop */}
          <nav aria-label="Navegação principal" className="hidden xl:block">
            <ul className="flex items-center gap-7">
              {mainNav.map((item) => {
                if (item.children) {
                  return (
                    <li
                      key={item.label}
                      ref={dropdownRef}
                      className="relative"
                      onMouseEnter={() => setPlatformOpen(true)}
                      onMouseLeave={() => setPlatformOpen(false)}
                    >
                      <button
                        type="button"
                        aria-expanded={platformOpen}
                        aria-haspopup="true"
                        aria-controls="platform-menu"
                        onClick={() => setPlatformOpen((value) => !value)}
                        className={`group inline-flex items-center gap-1.5 py-2 text-[0.83rem] font-medium tracking-[-0.01em] transition-colors duration-200 ${
                          platformActive || platformOpen
                            ? "text-white"
                            : "text-mist-300 hover:text-white"
                        }`}
                      >
                        {item.label}
                        <ChevronDown
                          aria-hidden="true"
                          className={`size-3.5 transition-transform duration-300 ${
                            platformOpen ? "rotate-180 text-lime" : "text-mist-500 group-hover:text-mist-300"
                          }`}
                        />
                        {(platformActive || platformOpen) && (
                          <span
                            aria-hidden="true"
                            className="absolute bottom-0 left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full bg-lime"
                          />
                        )}
                      </button>

                      <div
                        id="platform-menu"
                        aria-hidden={!platformOpen}
                        className={`absolute left-1/2 top-full w-[580px] -translate-x-1/2 pt-4 transition-all duration-300 ${
                          platformOpen
                            ? "visible translate-y-0 opacity-100"
                            : "pointer-events-none invisible -translate-y-2 opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink-800/95 p-2 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.75)] backdrop-blur-xl">
                          <div className="flex items-center justify-between px-3 pb-2 pt-2">
                            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-mist-500">
                              Plataforma SuperMei
                            </p>
                            <span className="inline-flex items-center gap-1.5 text-[0.65rem] font-medium text-lime">
                              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                              Ecossistema integrado
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-1.5">
                            {item.children.map((child) => {
                              const Icon = platformIcons[child.icon];
                              const active = isRouteActive(pathname, child.href);
                              return (
                                <Link
                                  key={child.href}
                                  href={child.href}
                                  className={`group/item flex items-start gap-3 rounded-xl p-3 transition-colors duration-200 ${
                                    active
                                      ? "bg-lime/[0.08] ring-1 ring-lime/20"
                                      : "hover:bg-white/[0.05]"
                                  }`}
                                >
                                  <span
                                    className={`mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[0.65rem] ring-1 transition-colors duration-200 ${
                                      active
                                        ? "bg-lime text-ink ring-lime"
                                        : "bg-lime/10 text-lime ring-lime/20 group-hover/item:bg-lime group-hover/item:text-ink group-hover/item:ring-lime"
                                    }`}
                                  >
                                    <Icon
                                      aria-hidden="true"
                                      className="size-[1.05rem]"
                                      strokeWidth={1.8}
                                    />
                                  </span>
                                  <span className="min-w-0 flex-1">
                                    <span className="flex items-center gap-1 font-sans text-[0.85rem] font-semibold text-white">
                                      {child.label}
                                      <ArrowUpRight
                                        aria-hidden="true"
                                        className="size-3.5 -translate-x-1 text-lime opacity-0 transition-all duration-200 group-hover/item:translate-x-0 group-hover/item:opacity-100"
                                      />
                                    </span>
                                    <span className="mt-1 block text-[0.76rem] leading-relaxed text-mist-400">
                                      {child.description}
                                    </span>
                                  </span>
                                </Link>
                              );
                            })}
                          </div>
                          <div className="mt-2 flex items-center justify-between rounded-xl bg-white/[0.03] px-3 py-2.5">
                            <span className="text-[0.72rem] text-mist-400">
                              Finanças, vendas, equipe e fornecedores em um só lugar.
                            </span>
                            <Link
                              href="/#plataforma"
                              onClick={() => setPlatformOpen(false)}
                              className="inline-flex shrink-0 items-center gap-1 text-[0.72rem] font-semibold text-lime transition-colors hover:text-lime-300"
                            >
                              Conhecer
                              <ArrowUpRight aria-hidden="true" className="size-3" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                }

                const active = isRouteActive(pathname, item.href ?? "/");
                return (
                  <li key={item.label} className="relative">
                    <Link
                      href={item.href ?? "/"}
                      className={`relative inline-flex py-2 text-[0.83rem] font-medium tracking-[-0.01em] transition-colors duration-200 ${
                        active ? "text-white" : "text-mist-300 hover:text-white"
                      }`}
                      aria-current={active ? "page" : undefined}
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
              className="hidden h-10 items-center gap-1.5 rounded-xl bg-lime px-4 text-[0.8rem] font-semibold tracking-[-0.01em] text-ink shadow-[0_10px_28px_-12px_rgba(186,253,2,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-lime-300 sm:inline-flex"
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
                if (item.children) {
                  return (
                    <li key={item.label} className="py-1">
                      <button
                        type="button"
                        aria-expanded={mobilePlatformOpen}
                        onClick={() => setMobilePlatformOpen((value) => !value)}
                        className={`flex w-full items-center justify-between py-3.5 text-left font-display text-[1.05rem] font-semibold tracking-[-0.02em] transition-colors ${
                          platformActive ? "text-lime" : "text-white"
                        }`}
                      >
                        Plataforma
                        <ChevronDown
                          aria-hidden="true"
                          className={`size-4 text-mist-400 transition-transform duration-300 ${
                            mobilePlatformOpen ? "rotate-180 text-lime" : ""
                          }`}
                        />
                      </button>
                      <div
                        className={`grid transition-all duration-300 ${
                          mobilePlatformOpen
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <ul className="space-y-1 pb-3">
                            {item.children.map((child) => {
                              const Icon = platformIcons[child.icon];
                              const active = isRouteActive(pathname, child.href);
                              return (
                                <li key={child.href}>
                                  <Link
                                    href={child.href}
                                    className={`flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors ${
                                      active
                                        ? "bg-lime/10 text-white ring-1 ring-lime/20"
                                        : "text-mist-300 hover:bg-white/[0.04] hover:text-white"
                                    }`}
                                  >
                                    <span
                                      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ring-1 ${
                                        active
                                          ? "bg-lime text-ink ring-lime"
                                          : "bg-lime/10 text-lime ring-lime/20"
                                      }`}
                                    >
                                      <Icon aria-hidden="true" className="size-4" strokeWidth={1.8} />
                                    </span>
                                    <span className="text-[0.9rem] font-medium">
                                      {child.label}
                                    </span>
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>
                    </li>
                  );
                }

                const active = isRouteActive(pathname, item.href ?? "/");
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href ?? "/"}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center justify-between py-3.5 font-display text-[1.05rem] font-semibold tracking-[-0.02em] transition-colors ${
                        active ? "text-lime" : "text-white hover:text-lime"
                      }`}
                    >
                      {item.label}
                      {active && (
                        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-lime" />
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

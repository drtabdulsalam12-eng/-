import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "./authContext";

const READER_NAV = [
  { ar: "المعرض", en: "Exhibition", to: "/" },
  { ar: "رفوفي", en: "Shelves", to: "/shelves" },
  { ar: "المساعد", en: "AI Assistant", to: "/assistant" },
  { ar: "المجتمع", en: "Community", to: "/community" },
  { ar: "الإعدادات", en: "Settings", to: "/settings" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const { user, locale, setLocale } = useAuth();
  const location = useLocation();

  return (
    <div style={{ minHeight: "100dvh", display: "flex", flexDirection: "column" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px", background: "var(--bv-surface)", borderBottom: "1px solid var(--bv-border)" }}>
        <Link to="/" style={{ textDecoration: "none", color: "var(--bv-ink)", fontWeight: 800 }}>BOOKVERSE</Link>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <button type="button" className="bv-btn-outline" onClick={() => setLocale(locale === "ar" ? "en" : "ar")}>
            {locale === "ar" ? "EN" : "عربي"}
          </button>
          <Link to="/notifications" className="bv-btn-outline" style={{ textDecoration: "none" }}>
            {locale === "ar" ? "الإشعارات" : "Alerts"}
          </Link>
          <Link to="/login" style={{ fontSize: 13, color: "var(--bv-ink-muted)", textDecoration: "none" }}>
            {user ? user.name : locale === "ar" ? "دخول" : "Sign in"}
          </Link>
        </div>
      </header>
      <main style={{ flex: 1, padding: 16, paddingBottom: 88, maxWidth: 1120, width: "100%", margin: "0 auto" }}>{children}</main>
      <nav aria-label={locale === "ar" ? "التنقل الرئيسي" : "Primary navigation"} style={{ position: "fixed", bottom: 0, insetInline: 0, display: "grid", gridTemplateColumns: "repeat(5, 1fr)", background: "var(--bv-surface)", borderTop: "1px solid var(--bv-border)" }}>
        {READER_NAV.map((item) => {
          const active = location.pathname === item.to;
          return (
            <Link key={item.to} to={item.to} style={{ textAlign: "center", textDecoration: "none", padding: "12px 4px", background: active ? "var(--bv-brown-primary)" : "transparent", color: active ? "#fff" : "var(--bv-ink)", fontWeight: active ? 700 : 500 }}>
              {locale === "ar" ? item.ar : item.en}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

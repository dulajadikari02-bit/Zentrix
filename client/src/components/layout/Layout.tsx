import { Suspense, useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import { metaFor } from "@shared/seo";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

/** Keeps <title>/<meta description> in sync on client-side navigation. */
function usePageMeta(pathname: string) {
  useEffect(() => {
    const meta = metaFor(pathname);
    document.title = meta.title;
    const set = (selector: string, attr: string, value: string) => {
      let el = document.head.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement("meta");
        const [, key, name] = /\[(\w+)="([^"]+)"\]/.exec(selector) ?? [];
        if (key && name) el.setAttribute(key, name);
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };
    set('meta[name="description"]', "content", meta.description);
    set('meta[property="og:title"]', "content", meta.title);
    set('meta[property="og:description"]', "content", meta.description);
  }, [pathname]);
}

/** Scroll to top on page change, or to the #hash target when present. */
function useScrollManager() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      let tries = 0;
      // Lazy pages may not have rendered the target yet: retry briefly.
      const find = () => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ block: "start" });
        } else if (tries++ < 20) {
          window.setTimeout(find, 50);
        }
      };
      find();
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname, hash, key]);
}

export function Layout() {
  const { pathname } = useLocation();
  usePageMeta(pathname);
  useScrollManager();

  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar />
      <main id="main" className="flex-1 focus:outline-none" tabIndex={-1}>
        <Suspense fallback={<div className="min-h-[70vh]" aria-busy="true" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

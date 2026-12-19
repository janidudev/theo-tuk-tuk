"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { links, contact } from "@/lib/navigation";
import { Icon } from "./icons";

export function SiteHeader() {
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const detail = path.startsWith("/services/");
  useEffect(() => {
    const update = () => setSolid(window.scrollY > 35);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => setOpen(false), [path]);
  return (
    <header
      className={`site-header${open || solid ? " solid" : ""}${open ? " open" : ""}`}
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap nav-bar">
        <Link
          href="/"
          className="brand"
          aria-label="Theo Tuk Tuk Tours home"
          onClick={() => setOpen(false)}
        />
        <Link
          href={detail || path === "/" ? "#booking" : contact}
          className="btn header-btn"
          onClick={() => setOpen(false)}
        >
          Plan your tour <Icon name="external" size={17} />
        </Link>
        <button
          type="button"
          ref={toggle}
          className="menu"
          aria-controls="nav"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? "close" : "menu"} size={25} />
        </button>
        <nav id="nav" aria-label="Main">
          {links.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              aria-current={
                path === href
                  ? "page"
                  : detail && href === "/services"
                    ? "location"
                    : undefined
              }
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

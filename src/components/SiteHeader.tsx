"use client";
import "@/styles/header.css";

import { useState } from "react";
import { TrackedPhone } from "@/components/TrackedPhone";

const IN_STOCK_URL = "https://artisticentrances.shop/collections/iron-doors";

const links = [
  { href: "/projects", label: "Our Work" },
  { href: "/catalog", label: "Door Catalog" },
  { href: IN_STOCK_URL, label: "In-Stock Doors", external: true },
  { href: "/design-your-door", label: "Design Your Door" },
  { href: "/las-vegas-iron-doors", label: "Las Vegas" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="Artistic Entrances home">
        <img src="/brand/logo-horizontal.png" alt="" width={196} height={95} />
      </a>
      <nav className={open ? "site-nav is-open" : "site-nav"} aria-label="Primary">
        <button
          aria-controls="primary-nav"
          aria-expanded={open}
          className="nav-toggle"
          onClick={() => setOpen((value) => !value)}
          type="button"
        >
          {open ? "Close" : "Menu"}
        </button>
        <div className="nav-links" id="primary-nav">
          {links.map((link) =>
            link.external ? (
              <a
                data-cta="in_stock_doors"
                data-cta-location="header_nav"
                href={link.href}
                key={link.href}
                onClick={() => setOpen(false)}
                rel="noopener noreferrer"
                target="_blank"
              >
                {link.label}
                <span aria-hidden="true" className="nav-external"> ↗</span>
                <span className="sr-only"> (opens the shop in a new tab)</span>
              </a>
            ) : (
              <a
                data-cta={link.href === "/catalog" ? "browse_catalog" : undefined}
                data-cta-location="header_nav"
                href={link.href}
                key={link.href}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ),
          )}
        </div>
      </nav>
      <div className="header-actions">
        <TrackedPhone className="header-phone" location="header" />
        <a className="header-cta" data-cta="custom_quote" data-cta-location="header" href="/contact">
          Get a Custom Quote
        </a>
      </div>
    </header>
  );
}

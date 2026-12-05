import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { company, media } from "./data";
import { emptyDraft, selectionFromSearch } from "./enquiry";
import { Action } from "./components/Shared";
import Home from "./pages/Home";
import { Product, Range, NotFound } from "./pages/Range";
import { Company, Manufacturing } from "./pages/Company";

const Enquire = lazy(() => import("./pages/Enquire"));

const titles: Record<string, string> = {
  "/": "From our floor. To the road. | K-TECH",
  "/range": "Motorcycle chains & sprockets | K-TECH",
  "/manufacturing": "Manufacturing & quality | Kayson Wheels India",
  "/company": "Our company | Kayson Wheels India",
  "/enquire": "Business enquiry | Kayson Wheels India",
};

export default function App() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [draft, setDraft] = useState(() =>
    selectionFromSearch(location.search, emptyDraft),
  );
  const main = useRef<HTMLElement>(null);
  const previousPath = useRef(location.pathname);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.title =
      titles[location.pathname] ??
      (location.pathname.startsWith("/range/")
        ? "Product range | K-TECH"
        : "Page not found | K-TECH");
    if (previousPath.current !== location.pathname) {
      window.scrollTo({ top: 0, behavior: "instant" });
      main.current?.focus({ preventScroll: true });
      previousPath.current = location.pathname;
    }
  }, [location.pathname]);

  // URL selections override only the route/product context; business details survive navigation.
  // The form tracks its review against the current navigation context.
  const selectedDraft =
    location.pathname === "/enquire"
      ? selectionFromSearch(location.search, draft)
      : draft;

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header
        className="site-header"
        onKeyDown={(event) => {
          if (event.key === "Escape" && menuOpen) {
            setMenuOpen(false);
            menuButton.current?.focus();
          }
        }}
      >
        <div className="nav-inner">
          <Link
            to="/"
            className="brand"
            aria-label="K-TECH by Kayson Wheels India — home"
            onClick={() => setMenuOpen(false)}
          >
            <img src={media.logo} alt="K-TECH" width="160" height="40" />
            <span>BY KAYSON WHEELS INDIA</span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            <NavLink to="/range">Our range</NavLink>
            <NavLink to="/manufacturing">Manufacturing & quality</NavLink>
            <NavLink to="/company">Our company</NavLink>
          </nav>
          <div className="header-actions">
            <Action
              to="/enquire?route=dealer"
              onClick={() => setMenuOpen(false)}
            >
              Partner with us
            </Action>
            <button
              ref={menuButton}
              className="menu-toggle icon-button"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav
            id="mobile-nav"
            className="mobile-nav"
            aria-label="Mobile navigation"
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setMenuOpen(false);
                menuButton.current?.focus();
              }
            }}
          >
            <NavLink to="/range" onClick={() => setMenuOpen(false)}>
              Our range
              <ArrowUpRight />
            </NavLink>
            <NavLink to="/manufacturing" onClick={() => setMenuOpen(false)}>
              Manufacturing & quality
              <ArrowUpRight />
            </NavLink>
            <NavLink to="/company" onClick={() => setMenuOpen(false)}>
              Our company
              <ArrowUpRight />
            </NavLink>
            <NavLink to="/enquire?route=oem" onClick={() => setMenuOpen(false)}>
              OEM enquiries
              <ArrowUpRight />
            </NavLink>
          </nav>
        )}
      </header>
      <main id="main" ref={main} tabIndex={-1}>
        <Suspense
          fallback={
            <div className="section loading" role="status">
              Loading enquiry…
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/range" element={<Range />} />
            <Route path="/range/:productId" element={<Product />} />
            <Route path="/manufacturing" element={<Manufacturing />} />
            <Route path="/company" element={<Company />} />
            <Route
              path="/enquire"
              element={
                <Enquire
                  draft={selectedDraft}
                  setDraft={(update) =>
                    setDraft((previous) => {
                      const contextual = selectionFromSearch(
                        location.search,
                        previous,
                      );
                      return typeof update === "function"
                        ? update(contextual)
                        : update;
                    })
                  }
                />
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" className="brand">
              <img src={media.logo} alt="K-TECH" width="160" height="40" />
              <span>BY KAYSON WHEELS INDIA</span>
            </Link>
            <p>
              The manufacturer behind the drive.
              <br />
              Motorcycle chains & sprocket kits.
            </p>
          </div>
          <div>
            <h2>LET’S TALK</h2>
            <a href={`tel:${company.telephone}`}>{company.phone}</a>
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <Link to="/enquire?route=dealer" className="footer-enquire">
              Business enquiries <ArrowUpRight size={14} />
            </Link>
          </div>
          <div>
            <h2>MADE IN LUDHIANA</h2>
            <address>
              {company.address.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </address>
            <Link to="/company">
              Meet Kayson Wheels India <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Kayson Wheels India</span>
          <span>K-TECH / ENGINEERED TO EXCEL.</span>
        </div>
      </footer>
    </>
  );
}

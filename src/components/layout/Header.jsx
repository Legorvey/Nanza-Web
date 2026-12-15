import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { siteConfig } from '../../content/site.config.js';
import './Header.css';
import {
  useDrawerMotion,
  useNavLinkMotion,
} from '../../lib/useNavigationMotion.js';
import { layoutCopy } from '../../content/interface.js';
import { supportsPageTransition } from '../../lib/navigation.js';
import { scrollPageTo } from '../../lib/scroll.js';

export function Header() {
  const [openRoute, setOpenRoute] = useState(null);
  const toggleRef = useRef(null);
  const drawerRef = useRef(null);
  const navRef = useRef(null);
  const { pathname, hash } = useLocation();
  const currentRoute = `${pathname}${hash}`;
  const menuOpen = openRoute === currentRoute;
  useDrawerMotion(drawerRef, menuOpen);
  useNavLinkMotion(navRef, currentRoute);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 640px)');
    const closeOnDesktop = () => {
      if (desktop.matches) setOpenRoute(null);
    };
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenRoute(null);
        toggleRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const closeMenu = () => {
    setOpenRoute(null);
    toggleRef.current?.focus({ preventScroll: true });
  };

  const contactTo = pathname === '/about' ? '/about#contact' : '/#contact';

  const handleContactClick = (event, { fromMobile = false } = {}) => {
    if (fromMobile) setOpenRoute(null);
    const target = document.getElementById('contact');
    if (target && hash === '#contact') {
      event.preventDefault();
      scrollPageTo(target);
    }
  };

  return (
    <header
      id="top"
      className="site-header fixed top-0 left-0 right-0 z-30 w-full px-4 pt-4 pb-2 sm:px-6 sm:pt-5"
    >
      <div className="site-header__capsule glass glass-grain shadow-soft mx-auto flex w-full max-w-[1280px] items-center justify-between gap-4 rounded-full px-5 py-2 sm:px-7">
        <Link
          to="/"
          viewTransition={supportsPageTransition()}
          className="site-wordmark inline-flex min-h-[40px] items-center whitespace-nowrap font-sans text-[15px] font-semibold tracking-tight text-ink no-underline transition-colors duration-200 hover:text-slate2 sm:text-base"
        >
          <img
            src="/images/favicon.png"
            alt=""
            width={36}
            height={36}
            decoding="async"
            className="site-wordmark__logo"
          />
          <span className="site-wordmark__text">{siteConfig.name}</span>
        </Link>

        <nav
          ref={navRef}
          className="site-nav hidden sm:flex sm:items-center"
          aria-label={layoutCopy.primary}
        >
          <ul className="site-nav__list m-0 flex list-none items-center gap-7 p-0">
            {siteConfig.nav.map((item) => (
              <li key={item.to}>
                {item.to.includes('#') ? (
                  <Link
                    to={item.to}
                    viewTransition={supportsPageTransition()}
                    className="site-nav__link inline-flex min-h-[40px] items-center font-sans text-[13px] font-medium uppercase tracking-[0.06em] text-slate2 no-underline transition-colors duration-200 hover:text-ink"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <NavLink
                    viewTransition={supportsPageTransition()}
                    to={item.to}
                    data-nav-link
                    className={({ isActive }) =>
                      isActive
                        ? 'site-nav__link is-active relative inline-flex min-h-[40px] items-center font-sans text-[13px] font-medium uppercase tracking-[0.06em] text-ink no-underline transition-colors duration-200'
                        : 'site-nav__link relative inline-flex min-h-[40px] items-center font-sans text-[13px] font-medium uppercase tracking-[0.06em] text-slate2 no-underline transition-colors duration-200 hover:text-ink'
                    }
                  >
                    {item.label}
                    <span className="nav-rule" aria-hidden="true" />
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden sm:flex sm:items-center">
          <Link
            to={contactTo}
            viewTransition={supportsPageTransition()}
            className="site-nav__cta btn-dark inline-flex min-h-[40px] items-center justify-center whitespace-nowrap rounded-full px-5 font-sans text-[12px] font-medium uppercase tracking-[0.06em] text-white no-underline transition-all duration-200 hover:opacity-90"
            onClick={handleContactClick}
          >
            {layoutCopy.contactCta}
          </Link>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle inline-flex min-h-[40px] items-center justify-center rounded-full px-4 font-sans text-[12px] font-medium uppercase tracking-[0.06em] text-ink transition-colors duration-200 hover:bg-white/50 sm:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() =>
            setOpenRoute((prev) =>
              prev === currentRoute ? null : currentRoute,
            )
          }
        >
          {menuOpen ? layoutCopy.close : layoutCopy.menu}
        </button>
      </div>

      <nav
        ref={drawerRef}
        id="mobile-nav"
        className={`mobile-nav glass-deep shadow-float mx-auto mt-2.5 w-full max-w-[1280px] rounded-3xl p-4 sm:hidden ${menuOpen ? 'is-open' : ''}`}
        inert={!menuOpen}
        aria-hidden={!menuOpen}
        aria-label={layoutCopy.mobile}
      >
        <ul className="mobile-nav__list m-0 flex list-none flex-col gap-1 p-0">
          {siteConfig.nav.map((item) => (
            <li key={item.to}>
              {item.to.includes('#') ? (
                <Link
                  viewTransition={supportsPageTransition()}
                  to={item.to}
                  className="mobile-nav__link flex min-h-[44px] items-center rounded-2xl px-4 font-sans text-[13px] font-medium uppercase tracking-[0.06em] text-slate2 no-underline transition-colors duration-200 hover:bg-white/40 hover:text-ink"
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
              ) : (
                <NavLink
                  viewTransition={supportsPageTransition()}
                  to={item.to}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    isActive
                      ? 'mobile-nav__link is-active flex min-h-[44px] items-center rounded-2xl bg-white/50 px-4 font-sans text-[13px] font-medium uppercase tracking-[0.06em] text-ink no-underline transition-colors duration-200'
                      : 'mobile-nav__link flex min-h-[44px] items-center rounded-2xl px-4 font-sans text-[13px] font-medium uppercase tracking-[0.06em] text-slate2 no-underline transition-colors duration-200 hover:bg-white/40 hover:text-ink'
                  }
                >
                  {item.label}
                </NavLink>
              )}
            </li>
          ))}
          <li className="pt-2">
            <Link
              viewTransition={supportsPageTransition()}
              to={contactTo}
              className="mobile-nav__cta btn-dark flex min-h-[44px] w-full items-center justify-center rounded-full px-5 font-sans text-[12px] font-medium uppercase tracking-[0.06em] text-white no-underline transition-all duration-200 hover:opacity-90"
              onClick={(event) => handleContactClick(event, { fromMobile: true })}
            >
              {layoutCopy.contactCta}
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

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
    <header id="top" className="site-header">
      <div className="site-header__capsule glass glass-grain shadow-soft">
        <Link
          to="/"
          viewTransition={supportsPageTransition()}
          className="site-wordmark"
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
          className="site-nav"
          aria-label={layoutCopy.primary}
        >
          <ul className="site-nav__list">
            {siteConfig.nav.map((item) => (
              <li key={item.to}>
                {item.to.includes('#') ? (
                  <Link
                    to={item.to}
                    viewTransition={supportsPageTransition()}
                    className="site-nav__link"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <NavLink
                    viewTransition={supportsPageTransition()}
                    to={item.to}
                    data-nav-link
                    className={({ isActive }) =>
                      isActive ? 'site-nav__link is-active' : 'site-nav__link'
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

        <div className="site-header__cta-wrap">
          <Link
            to={contactTo}
            viewTransition={supportsPageTransition()}
            className="site-nav__cta btn-dark"
            onClick={handleContactClick}
          >
            {layoutCopy.contactCta}
          </Link>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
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
        className={`mobile-nav glass-deep shadow-float ${menuOpen ? 'is-open' : ''}`}
        inert={!menuOpen}
        aria-hidden={!menuOpen}
        aria-label={layoutCopy.mobile}
      >
        <ul className="mobile-nav__list">
          {siteConfig.nav.map((item) => (
            <li key={item.to}>
              {item.to.includes('#') ? (
                <Link
                  viewTransition={supportsPageTransition()}
                  to={item.to}
                  className="mobile-nav__link"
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
                      ? 'mobile-nav__link is-active'
                      : 'mobile-nav__link'
                  }
                >
                  {item.label}
                </NavLink>
              )}
            </li>
          ))}
          <li className="mobile-nav__cta-item">
            <Link
              viewTransition={supportsPageTransition()}
              to={contactTo}
              className="mobile-nav__cta btn-dark"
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

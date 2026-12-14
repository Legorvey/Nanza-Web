import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { siteConfig } from '../../content/site.config.js';
import { Container } from './Container.jsx';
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
    <header id="top" className={pathname === "/" ? "site-header site-header--home" : "site-header"}>
      <Container className="site-header__inner">
        <Link to="/" viewTransition={supportsPageTransition()} className="site-wordmark">
          <span className="site-wordmark__text">{siteConfig.name}</span>
        </Link>

        <nav ref={navRef} className="site-nav" aria-label={layoutCopy.primary}>
          <ul className="site-nav__list">
            {siteConfig.nav.map((item) => (
              <li key={item.to}>
                {item.to.includes('#') ? (
                  <Link to={item.to} viewTransition={supportsPageTransition()} className="site-nav__link">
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
            <li>
              <Link
                to={contactTo}
                viewTransition={supportsPageTransition()}
                className="site-nav__cta"
                onClick={handleContactClick}
              >
                <span>{layoutCopy.contactCta}</span>
                <svg
                  className="site-nav__cta-arrow"
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2.5 7h9M8 3.5L11.5 7 8 10.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </li>
          </ul>
        </nav>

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
      </Container>

      <nav
        ref={drawerRef}
        id="mobile-nav"
        className="mobile-nav"
        inert={!menuOpen}
        aria-hidden={!menuOpen}
        aria-label={layoutCopy.mobile}
      >
        <Container>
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
            <li>
              <Link
                viewTransition={supportsPageTransition()}
                to={contactTo}
                className="mobile-nav__cta"
                onClick={(event) => handleContactClick(event, { fromMobile: true })}
              >
                <span>{layoutCopy.contactCta}</span>
                <svg
                  className="site-nav__cta-arrow"
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2.5 7h9M8 3.5L11.5 7 8 10.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </li>
          </ul>
        </Container>
      </nav>
    </header>
  );
}

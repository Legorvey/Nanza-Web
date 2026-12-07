import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { siteConfig } from '../../content/site.config.js';
import { Container } from './Container.jsx';
import './Header.css';

export function Header() {
  const [openRoute, setOpenRoute] = useState(null);
  const toggleRef = useRef(null);
  const { pathname, hash } = useLocation();
  const currentRoute = `${pathname}${hash}`;
  const menuOpen = openRoute === currentRoute;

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

  const closeMenu = () => setOpenRoute(null);

  return (
    <header className="site-header">
      <Container className="site-header__inner">
        <Link to="/" className="site-wordmark">
          {siteConfig.name}
        </Link>

        <nav className="site-nav" aria-label="Primary">
          <ul className="site-nav__list">
            {siteConfig.nav.map((item) => (
              <li key={item.to}>
                {item.to.includes('#') ? (
                  <Link to={item.to} className="site-nav__link">
                    {item.label}
                  </Link>
                ) : (
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      isActive ? 'site-nav__link is-active' : 'site-nav__link'
                    }
                  >
                    {item.label}
                  </NavLink>
                )}
              </li>
            ))}
            <li>
              <a
                href={siteConfig.resume.href}
                target="_blank"
                rel="noreferrer"
                className="site-nav__resume"
              >
                {siteConfig.resume.label}
                <span className="sr-only"> (opens in new tab)</span>
              </a>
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
            setOpenRoute((prev) => (prev === currentRoute ? null : currentRoute))
          }
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </Container>

      {menuOpen && (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation">
          <Container>
            <ul className="mobile-nav__list">
              {siteConfig.nav.map((item) => (
                <li key={item.to}>
                  {item.to.includes('#') ? (
                    <Link to={item.to} className="mobile-nav__link" onClick={closeMenu}>
                      {item.label}
                    </Link>
                  ) : (
                    <NavLink
                      to={item.to}
                      onClick={closeMenu}
                      className={({ isActive }) =>
                        isActive ? 'mobile-nav__link is-active' : 'mobile-nav__link'
                      }
                    >
                      {item.label}
                    </NavLink>
                  )}
                </li>
              ))}
              <li>
                <a
                  href={siteConfig.resume.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mobile-nav__link"
                  onClick={closeMenu}
                >
                  {siteConfig.resume.label}
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              </li>
            </ul>
          </Container>
        </nav>
      )}
    </header>
  );
}

import { Link } from 'react-router';
import { siteConfig } from '../../content/site.config.js';
import { scrollPageTo } from '../../lib/scroll.js';
import './Hero.css';

export function Hero() {
  const { headlinePhrases, subheadline, selectedWork } = siteConfig.home;
  function focusWork(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const section = document.getElementById('selected-work');
    section.focus({ preventScroll: true });
    if (location.hash === '#selected-work') scrollPageTo(section);
  }

  return (
    <section className="hero">
      <div className="hero__intro">
        <h1>{headlinePhrases[0]} <em>{headlinePhrases[1]}</em></h1>
        <p>{subheadline}</p>
        <Link to="#selected-work" onClick={focusWork}>
          {selectedWork}<span aria-hidden="true">↓</span>
        </Link>
      </div>
    </section>
  );
}

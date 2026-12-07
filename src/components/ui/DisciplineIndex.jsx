import { Link } from 'react-router';
import { DISCIPLINES } from '../../lib/disciplines.js';
import { heroCopy } from '../../content/interface.js';
import './DisciplineIndex.css';
import { supportsPageTransition } from '../../lib/navigation.js';

export function DisciplineIndex() {
  return (
    <nav className="discipline-index" aria-label={heroCopy.disciplines}>
      <svg
        className="discipline-index__vector"
        viewBox="0 0 40 208"
        width="40"
        height="208"
        aria-hidden="true"
        fill="none"
      >
        <path data-index-stroke d="M4 26V182" />
        {DISCIPLINES.map((discipline, index) => (
          <path
            key={discipline.id}
            data-index-stroke
            d={`M4 ${26 + index * 52}H32`}
          />
        ))}
      </svg>
      <ol className="discipline-index__list">
        {DISCIPLINES.map((discipline, index) => (
          <li key={discipline.id}>
            <Link
              viewTransition={supportsPageTransition()}
              className="discipline-index__link"
              to={`/work?discipline=${discipline.id}`}
            >
              <span className="discipline-index__number label tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="discipline-index__name">{discipline.label}</span>
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}

import { ArtObject } from './ArtObject.jsx';

function Magazine() {
  return <>
    <path fill="var(--rose)" d="M1 4 117 0 120 154 4 159Q1 158 1 155Z"/>
    <path fill="var(--paper)" d="M5 1 116 0 116 150 7 154Z"/>
    <path className="nib" d="m8 150 103-3M10 154l95-4m-39-134 46-1m-46 5 30-.8"/>
    <text x="12" y="17" stroke="none" fill="var(--ink)" fontFamily="var(--font-display)" fontSize="17" fontStyle="italic">Aa</text>
    <path fill="var(--blush)" stroke="none" d="m13 22 94-2 1 81-94 3Z"/>
    {/* A two-colour architectural spread, with a stepped facade in profile. */}
    <circle cx="79" cy="44" r="15" fill="var(--peach)" stroke="none"/>
    <path fill="var(--paper)" d="m14 83 17-1V70l16-1V57l17-1V44l17-1v59l-67 2Z"/>
    <path fill="var(--ink)" d="m82 43 12 7 1 52H81Z"/>
    <path className="nib" d="m18 88 48-2m-29-10 29-1m-15-10 16-1m-47 31 47-1m20-41 5 3m-5 3 5 3"/>
    <path fill="var(--ink)" stroke="none" d="m14 112 59-2 .2 4-59 2Z"/>
    <path className="nib" d="m15 124 37-1m-37 5 32-1m-32 6 36-1m-36 6 24-1m20-14 47-2m-47 7 42-2m-42 7 46-2m-46 7 26-1"/>
  </>;
}

function Swatches() {
  const leaves = [
    [48, '#bf808e', '#e6a9b5'], [24, '#d6a38e', '#f4cbbb'],
    [0, '#aa6b78', '#e2a1ad'], [-24, '#e0a99a', '#efd1bc'],
  ];
  return leaves.map(([angle, top, bottom]) => <g key={angle} transform={`rotate(${angle} 14 108)`}>
    <path fill="var(--paper)" d="M0 0 29 1 29 108Q28 120 15 120 2 120 2 109Z"/>
    <path fill={top} stroke="none" d="m3 4 23 1v35L4 39Z"/>
    <path fill={bottom} stroke="none" d="m4 43 22 1v33L4 76Z"/>
    <path className="nib" d="m7 83 14 .5m-14 4 9 .3"/>
    <circle cx="15" cy="108" r="3.2" fill="var(--ink)" stroke="none"/>
  </g>);
}

function Notebook() {
  return <>
    <path fill="var(--rose)" d="M2 27Q38 9 73 18 103-2 151 0l35 73q-39 0-81 21Q68 85 32 103Z"/>
    <path fill="var(--peach)" d="M2 20q39-18 71-7 33-20 77-17l32 73q-39 1-79 20-33-10-70 11Z"/>
    <path fill="var(--paper)" d="M0 15Q42-2 72 8 103-12 149-10l31 75q-44 1-78 21-31-12-70 9Z"/>
    <path className="nib" d="m72 9 30 76m-26-69 24 61M35 97q33-17 65-9m9-3q29-15 65-18"/>
    <path fill="var(--blush)" d="m165 53 15 12-11 1q-4-6-4-13Z"/>
    {/* Little thumbnail frames and loose pencil notes across the gutter. */}
    <path fill="var(--blush)" d="m18 25 36-7 7 15-36 8Z"/>
    <path className="nib" d="m27 37 6-5 6 1 7-8 10 6M29 52q4-5 7-2t7-2q3 0 3 2l7-4m-19 14 31-8m-28 13 24-6m-21 11 30-8m21-37 22-8m-20 13 32-11m-28 18 35-11m-31 17 25-8"/>
    <path fill="var(--peach)" d="m110 53 29-9 5 11-29 9Z"/>
    <path className="nib" d="m117 59 6-5 5 1 5-6 6 3"/>
    <g transform="translate(78 62) rotate(-25)">
      <path fill="var(--peach)" d="M0 0 82-1 89 2 82 5 0 6-12 3Z"/>
      <path fill="var(--rose)" d="m76-1 8 .2 5 2.8-6 3-7 .3Z"/>
      <path className="nib" d="m2 3 72-1M0 0l2 3-2 3"/>
      <path fill="var(--ink)" stroke="none" d="m-12 3 5-1.4v2.7Z"/>
    </g>
  </>;
}

function Camera() {
  return <>
    {/* A slack wrist strap and the folded metal lip of the top plate. */}
    <path fill="none" strokeWidth="3.6" d="M8 42C-14 39-27 71-17 101-10 121 10 126 3 108-3 93-11 83-9 69q1-19 17-22"/>
    <path fill="var(--rose)" d="m4 15 14-9 128-1 12 9-2 77-10 8-137-1q-7 0-7-8Z"/>
    <path fill="var(--paper)" d="M3 15q2-5 9-5l131-1q9 0 10 9l-2 71q-1 8-8 8L9 98Q1 98 1 89Z"/>
    <path fill="var(--blush)" d="m2 34 150-2-1 54q0 7-8 8L9 96q-6 0-7-6Z"/>
    <path fill="var(--rose)" stroke="none" d="m3 39 8 1 1 44q0 6 5 10l-7 .5q-7 0-7-7Z"/>
    <path fill="url(#camera-stipple)" stroke="none" d="m12 43 31-1q-8 19 1 34l-29 12ZM112 75l15-6-1 18-24 1Z"/>
    <path fill="var(--paper)" d="m16 8 2-5 20-1 3 6ZM110 6V3q8-5 17 0v3Z"/>
    <path className="nib" d="m10 17 41-.4m-40 4 14-.3m109 14-1 54m3-50-1 46m3-48-1 47"/>
    <path fill="var(--peach)" d="m13 23 23-.5v8l-23 .6Z"/>
    <path className="nib" d="m17 25 1 4m3-4 1 4m3-4 1 4m3-4 1 4"/>
    <path fill="var(--ink)" d="m115 16 14-.5v8l-14 .4Z"/>
    <circle cx="140" cy="20" r="2.5" fill="var(--rose)"/>
    <ellipse cx="83" cy="60" rx="36" ry="34" fill="var(--ink)"/>
    <ellipse cx="80" cy="58" rx="34" ry="33" fill="var(--paper)"/>
    <ellipse cx="79" cy="57" rx="28" ry="27" fill="var(--blush)"/>
    <circle cx="78" cy="56" r="21" fill="var(--ink)"/>
    <path fill="var(--rose)" stroke="none" d="M61 55q1-15 16-16-10 5-11 16Zm20 18 10-12 5-4q-1 13-15 16Z"/>
    <path d="M67 53q2-10 12-9m-12 14 4 6m12 1q5-1 8-8" stroke="var(--paper)" fill="none" strokeWidth="1.6"/>
    <ellipse cx="74" cy="51" rx="4.5" ry="3.5" fill="var(--paper)" stroke="none"/>
    <path className="nib" d="m52 45 3-4m-4 9 2-4m51 21-2 5m-1-1-3 4m-87 9 11-.2m-10 4 8-.2"/>
  </>;
}

function Film() {
  return <>
    <path fill="var(--rose)" d="M9 16C22-7 54 2 49 21c-2 8-13 12-18 12l-9-9q8-1 11-7-15-4-24 10Z"/>
    <path fill="var(--ink)" d="M8 14c12-12 32-4 42 8 20 23 42 23 66 10 19-11 38-17 58-10l-4 24c-21-8-35 0-55 11-31 17-56 12-81-13C23 33 15 31 7 34-2 37 0 48 10 52-7 52-9 30 8 14Z"/>
    <path fill="var(--blush)" stroke="none" d="m10 17q12-5 23 4l-3 12q-11-8-21-6Zm29 8 19 15-2 12-21-15Zm24 17q10 5 20 5l-2 13q-11-1-20-6Zm25 5q11-1 21-7l-1 13q-10 6-22 7Zm27-10 20-10-2 14-20 10Zm26-12q12-4 25-1l-2 13q-12-2-25 3Z"/>
    <g fill="none" stroke="var(--paper)" strokeWidth="2.2" strokeDasharray="2 5">
      <path d="M8 14C39 1 52 67 111 36q35-22 59-15"/>
      <path d="M5 31c30-12 46 57 108 23q35-22 55-12"/>
    </g>
  </>;
}

export function CreativeStillLife() {
  return <svg className="hero-art hero-art--left" viewBox="0 0 440 310" aria-hidden="true" focusable="false">
    <defs>
      <pattern id="camera-stipple" width="6" height="5" patternUnits="userSpaceOnUse">
        <path fill="var(--rose)" stroke="none" d="M1 .5 2 .1l.6 1.1-1.2.6Zm3 3 1-.2.2 1-1.1.4Z"/>
      </pattern>
    </defs>
    <ArtObject name="magazine" placement="translate(49px, 44px) rotate(-14deg)" depth={2}><Magazine /></ArtObject>
    <ArtObject name="swatches" placement="translate(185px, 61px) rotate(5deg)" compact="translate(172px, 38px) rotate(5deg) scale(1.6)" depth={3}><Swatches /></ArtObject>
    <ArtObject name="notebook" placement="translate(190px, 182px) rotate(2deg) scale(1.22)" depth={4}><Notebook /></ArtObject>
    <ArtObject name="camera" placement="translate(40px, 151px) rotate(-10deg) scale(1.24)" compact="translate(61px, 119px) rotate(-9deg) scale(1.76)" depth={7}><Camera /></ArtObject>
    <ArtObject name="film" placement="translate(76px, 232px) rotate(4deg)" compact="translate(114px, 212px) rotate(3deg) scale(1.37)" depth={5}><Film /></ArtObject>
  </svg>;
}

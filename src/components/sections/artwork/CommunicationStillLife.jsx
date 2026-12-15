import { ArtObject } from './ArtObject.jsx';

function Microphone() {
  return <>
    <path fill="var(--ink)" d="M15 49q15 6 30-1l-8 125q-4 8-12 2Z"/>
    <path fill="var(--peach)" d="m25 105 12-1-4 62-5 2Z"/>
    <path className="nib" d="m29 112 1 46"/>
    <path fill="var(--paper)" d="M10 53C-6 39-1 12 13 4c19-12 43 1 45 20 3 14-5 29-15 34Z"/>
    <g fill="none" strokeWidth="1.15">
      <path d="M4 18q23 12 49-4M2 23q28 13 54-3M2 29q27 13 55-3M3 35q26 13 53-2M6 42q26 10 47-3M11 48q22 7 37-2"/>
      <path d="M16 5Q-1 28 16 50M22 2Q8 27 23 52M29 1q-7 24 2 53M35 1q4 25 2 51M41 4q10 20 2 44M47 7q11 17 4 33"/>
    </g>
    <path fill="var(--blush)" d="M6 39q24 12 49-5l-1 7q-21 16-45 6Z"/>
    <path fill="var(--paper)" d="m4 61 36-5 15 7-2 27-35 9-14-9Z"/>
    <path fill="var(--rose)" d="m4 61 14 8v30L4 90Z"/>
    <path className="nib" d="m18 69 37-6"/>
    <path fill="none" stroke="var(--rose)" strokeWidth="2.4" d="m26 82 1-4m4 6 1-12m4 10 1-10m4 8 .5-6m4 4 .5-3"/>
  </>;
}

function Phone() {
  return <>
    <path fill="var(--ink)" d="M10 1 70 0q10 0 11 11l2 135q0 9-9 11l-61 1q-11 0-12-10L0 12Q0 3 10 1Z"/>
    <path fill="var(--paper)" d="m10 4 59-1q7 0 7 9l2 132q0 7-7 8l-59 2q-7 0-7-8L4 14Q4 5 10 4Z"/>
    <path fill="var(--ink)" d="m27 4 26-1-2 5-21 1Z"/>
    <circle cx="16" cy="22" r="5" fill="var(--blush)" strokeWidth="1"/>
    <path className="nib" d="m25 21 21-.5m-21 4 14-.4m21-4 6-.2"/>
    {/* A close crop of an editorial still life inside the feed. */}
    <path fill="var(--blush)" strokeWidth="1" d="m10 33 59-1 1 56-59 1Z"/>
    <path fill="var(--peach)" stroke="none" d="m11 65 58-25 1 47-59 1Z"/>
    <path fill="var(--paper)" d="m30 55 19-1 3 19q-9 5-18 1Z"/>
    <path fill="none" d="M49 58q10-6 9 1-1 9-7 8"/>
    <ellipse cx="39" cy="54" rx="10" ry="2.8" fill="var(--ink)"/>
    <path className="nib" d="M34 48q-5-5 0-9m8 10q4-5 1-9"/>
    <path className="nib" d="m13 96 28-.3m-28 5 48-.6m-48 5 33-.4"/>
    <path fill="var(--peach)" strokeWidth=".9" d="m13 115 23-.3v19l-23 .4Z"/>
    <path fill="var(--blush)" strokeWidth=".9" d="m41 114 23-.4v20l-22 .3Z"/>
    <path className="nib" d="m17 129 9-8 7 6m12 2 6-9 4 4 6-6M31 145l17-.3"/>
  </>;
}

function Carton() {
  return <>
    <path fill="var(--peach)" d="m0 40 21-31 45-9 32 17 14 24-8 72-67 14L3 103Z"/>
    <path fill="var(--paper)" d="m0 40 28-27 19 21-10 93L3 103Z"/>
    <path fill="var(--blush)" d="m0 40 37 21 75-20-8 72-67 14L3 103Z"/>
    <path fill="var(--peach)" d="m0 40 37 21v66L3 103Z"/>
    <path fill="var(--paper)" d="m28 13 51-11 19 15-51 17Z"/>
    <path fill="var(--ink)" d="m39 16 30-7 5 4-31 8Z"/>
    <path fill="var(--paper)" d="m37 61 10-27 51-17 14 24Z"/>
    {/* Wraparound printed bands follow the carton folds. */}
    <path fill="var(--rose)" stroke="none" d="m3 58 34 19 73-19-.7 9-73 19L4 67Zm2 17 32 18 71-18-.6 4-70.4 20L5 80Z"/>
    <path className="nib" d="m33 62 .6 59M9 94l16 10m-15-5 11 7m64-1 12-3m-13 6 11-3m-11 6 7-2"/>
    <path fill="url(#carton-hatch)" stroke="none" d="m5 83 25 16 1 21-25-18Z"/>
    <path className="nib" d="m45 56 9-18m-4 17 8-17m-3 15 6-15"/>
  </>;
}

function Matcha() {
  return <>
    <path fill="var(--paper)" d="m3 39 104-2-9 112c-2 14-75 21-81 4Z"/>
    <path fill="#b9c395" stroke="none" d="M9 58q48 12 93-3l-9 92c-3 12-66 17-71 3Z"/>
    {/* Milk and tea meet in irregular ribbons along the clear cup wall. */}
    <path fill="#e7e7c8" stroke="none" d="M11 69c15 7 16 20 32 25 16 6 35 1 44-6-9 13-15 19-35 15-19-4-16 4-30 1l-4-6Zm9 56c14 8 23 5 39 11s24 0 35-6l-2 16q-14 11-41 8l-26-4Z"/>
    <path fill="none" stroke="#778361" strokeWidth="1.3" d="M16 67c20 5 19 22 42 23m5 1q11 0 22-7m-61 38q8 3 13 2m37 14q10 0 16-5"/>
    <path fill="var(--paper)" d="M0 39q-1-7 5-11l5-6q48-17 88-4l7 8q6 2 5 9l-1 7C87 55 28 58 1 46Z"/>
    <ellipse cx="54" cy="28" rx="48" ry="12.5" fill="#d7deba" transform="rotate(-3 54 28)"/>
    <g stroke="#768464" strokeWidth="1.1" fill="#e8ead6">
      <path d="m19 27 12-6 12 3-6 8-14 1Zm49 0 8-7 12 2-4 8-12 2Z"/>
    </g>
    <path fill="var(--paper)" d="m58 28 10-49 8 2-11 47q-4 2-7 0Z"/>
    <path fill="var(--rose)" stroke="none" d="m68-20 7 1-.4 2-7-1Z"/>
    <path className="nib" d="m72-12-6 29"/>
    <path className="nib" d="M5 40q22 7 48 4m8 0q27-1 44-9M21 143q2 6 7 7m52 0 8-2"/>
    <path fill="none" stroke="var(--paper)" strokeWidth="3" d="m18 60 2 14m1 6 1 7m74-33-2 20"/>
    <ellipse cx="55" cy="102" rx="20" ry="21" fill="var(--paper)" strokeWidth="1.4"/>
    <g clipPath="url(#mimu-label)">
      <svg x="37" y="84" width="36" height="36" viewBox="323 224 32 32" overflow="hidden">
        <image href="/images/projects/mimu.jpg" width="800" height="450"/>
      </svg>
    </g>
  </>;
}

function Envelope() {
  return <>
    <path fill="var(--blush)" d="m0 32 41-33q4-4 9 0l44 29-1 56-89 2Z"/>
    <path fill="var(--paper)" d="m9 28-1-19 68-8 8 51-63 12Z"/>
    <path className="nib" d="m18 21 20-3m-19 9 36-5m-35 11 29-4m7 10q3-5 5-4t3 0l4-4"/>
    <path fill="var(--peach)" d="m0 32 48 22 46-26-1 56-89 2Z"/>
    <path fill="var(--paper)" d="m4 85 37-34q4-4 9-1l43 33Z"/>
    <path className="nib" d="m8 79 18-16m44 7 15 9m-72 2 10-.2"/>
  </>;
}

export function CommunicationStillLife() {
  return <svg className="hero-art hero-art--right" viewBox="0 0 440 310" aria-hidden="true" focusable="false">
    <defs>
      <clipPath id="mimu-label"><circle cx="55" cy="102" r="16"/></clipPath>
      <pattern id="carton-hatch" width="5" height="6" patternUnits="userSpaceOnUse">
        <path d="m0 4 2-3m1 5 2-3" fill="none" stroke="var(--rose)" strokeWidth=".85"/>
      </pattern>
    </defs>
    <ArtObject name="phone" placement="translate(191px, 66px) rotate(-14deg) scale(1.08)" depth={2}><Phone /></ArtObject>
    <ArtObject name="microphone" placement="translate(362px, 14px) rotate(20deg) scale(1.12)" compact="translate(305px, 20px) rotate(21deg) scale(1.45)" depth={3}><Microphone /></ArtObject>
    <ArtObject name="packaging" placement="translate(293px, 153px) rotate(4deg)" depth={4}><Carton /></ArtObject>
    <ArtObject name="matcha" placement="translate(139px, 110px) rotate(5deg) scale(1.14)" compact="translate(135px, 72px) rotate(5deg) scale(1.39)" depth={7}><Matcha /></ArtObject>
    <ArtObject name="envelope" placement="translate(43px, 207px) rotate(-14deg) scale(1.12)" compact="translate(49px, 201px) rotate(-12deg) scale(1.15)" depth={5}><Envelope /></ArtObject>
  </svg>;
}

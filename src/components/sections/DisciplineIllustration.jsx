function SwatchesObject() {
  const leaves = [
    [48, '#bf808e', '#e6a9b5'],
    [24, '#d6a38e', '#f4cbbb'],
    [0, '#aa6b78', '#e2a1ad'],
    [-24, '#e0a99a', '#efd1bc'],
  ];

  return (
    <svg
      className="focus-illustration focus-illustration--branding"
      viewBox="-50 -10 165 142"
      aria-hidden="true"
      focusable="false"
    >
      {leaves.map(([angle, top, bottom]) => (
        <g key={angle} transform={`rotate(${angle} 14 108)`}>
          <path fill="var(--paper)" d="M0 0 29 1 29 108Q28 120 15 120 2 120 2 109Z" />
          <path fill={top} stroke="none" d="m3 4 23 1v35L4 39Z" />
          <path fill={bottom} stroke="none" d="m4 43 22 1v33L4 76Z" />
          <path className="nib" d="m7 83 14 .5m-14 4 9 .3" />
          <circle cx="15" cy="108" r="3.2" fill="var(--ink)" stroke="none" />
        </g>
      ))}
    </svg>
  );
}

function CameraObject() {
  return (
    <svg
      className="focus-illustration focus-illustration--content"
      viewBox="-34 -4 198 136"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern
          id="disc-camera-stipple"
          width="6"
          height="5"
          patternUnits="userSpaceOnUse"
        >
          <path
            fill="var(--rose)"
            stroke="none"
            d="M1 .5 2 .1l.6 1.1-1.2.6Zm3 3 1-.2.2 1-1.1.4Z"
          />
        </pattern>
      </defs>
      <g transform="rotate(-4 78 60)">
        <path
          fill="none"
          strokeWidth="3.6"
          d="M8 42C-14 39-27 71-17 101-10 121 10 126 3 108-3 93-11 83-9 69q1-19 17-22"
        />
        <path fill="var(--rose)" d="m4 15 14-9 128-1 12 9-2 77-10 8-137-1q-7 0-7-8Z" />
        <path
          fill="var(--paper)"
          d="M3 15q2-5 9-5l131-1q9 0 10 9l-2 71q-1 8-8 8L9 98Q1 98 1 89Z"
        />
        <path
          fill="var(--blush)"
          d="m2 34 150-2-1 54q0 7-8 8L9 96q-6 0-7-6Z"
        />
        <path
          fill="var(--rose)"
          stroke="none"
          d="m3 39 8 1 1 44q0 6 5 10l-7 .5q-7 0-7-7Z"
        />
        <path
          fill="url(#disc-camera-stipple)"
          stroke="none"
          d="m12 43 31-1q-8 19 1 34l-29 12ZM112 75l15-6-1 18-24 1Z"
        />
        <path
          fill="var(--paper)"
          d="m16 8 2-5 20-1 3 6ZM110 6V3q8-5 17 0v3Z"
        />
        <path
          className="nib"
          d="m10 17 41-.4m-40 4 14-.3m109 14-1 54m3-50-1 46m3-48-1 47"
        />
        <path fill="var(--peach)" d="m13 23 23-.5v8l-23 .6Z" />
        <path className="nib" d="m17 25 1 4m3-4 1 4m3-4 1 4m3-4 1 4" />
        <path fill="var(--ink)" d="m115 16 14-.5v8l-14 .4Z" />
        <circle cx="140" cy="20" r="2.5" fill="var(--rose)" />
        <ellipse cx="83" cy="60" rx="36" ry="34" fill="var(--ink)" />
        <ellipse cx="80" cy="58" rx="34" ry="33" fill="var(--paper)" />
        <ellipse cx="79" cy="57" rx="28" ry="27" fill="var(--blush)" />
        <circle cx="78" cy="56" r="21" fill="var(--ink)" />
        <path
          fill="var(--rose)"
          stroke="none"
          d="M61 55q1-15 16-16-10 5-11 16Zm20 18 10-12 5-4q-1 13-15 16Z"
        />
        <path
          d="M67 53q2-10 12-9m-12 14 4 6m12 1q5-1 8-8"
          stroke="var(--paper)"
          fill="none"
          strokeWidth="1.6"
        />
        <ellipse
          cx="74"
          cy="51"
          rx="4.5"
          ry="3.5"
          fill="var(--paper)"
          stroke="none"
        />
        <path
          className="nib"
          d="m52 45 3-4m-4 9 2-4m51 21-2 5m-1-1-3 4m-87 9 11-.2m-10 4 8-.2"
        />
      </g>
    </svg>
  );
}

function PhoneObject() {
  return (
    <svg
      className="focus-illustration focus-illustration--marketing"
      viewBox="-14 -8 112 174"
      aria-hidden="true"
      focusable="false"
    >
      <g transform="rotate(-5 42 79)">
        <path
          fill="var(--ink)"
          d="M10 1 70 0q10 0 11 11l2 135q0 9-9 11l-61 1q-11 0-12-10L0 12Q0 3 10 1Z"
        />
        <path
          fill="var(--paper)"
          d="m10 4 59-1q7 0 7 9l2 132q0 7-7 8l-59 2q-7 0-7-8L4 14Q4 5 10 4Z"
        />
        <path fill="var(--ink)" d="m27 4 26-1-2 5-21 1Z" />
        <circle cx="16" cy="22" r="5" fill="var(--blush)" strokeWidth="1" />
        <path className="nib" d="m25 21 21-.5m-21 4 14-.4m21-4 6-.2" />
        <path fill="var(--blush)" strokeWidth="1" d="m10 33 59-1 1 56-59 1Z" />
        <path
          fill="var(--peach)"
          stroke="none"
          d="m11 65 58-25 1 47-59 1Z"
        />
        <path fill="var(--paper)" d="m30 55 19-1 3 19q-9 5-18 1Z" />
        <path fill="none" d="M49 58q10-6 9 1-1 9-7 8" />
        <ellipse cx="39" cy="54" rx="10" ry="2.8" fill="var(--ink)" />
        <path className="nib" d="M34 48q-5-5 0-9m8 10q4-5 1-9" />
        <path className="nib" d="m13 96 28-.3m-28 5 48-.6m-48 5 33-.4" />
        <path fill="var(--peach)" strokeWidth=".9" d="m13 115 23-.3v19l-23 .4Z" />
        <path fill="var(--blush)" strokeWidth=".9" d="m41 114 23-.4v20l-22 .3Z" />
        <path
          className="nib"
          d="m17 129 9-8 7 6m12 2 6-9 4 4 6-6M31 145l17-.3"
        />
      </g>
    </svg>
  );
}

function MicrophoneObject() {
  return (
    <svg
      className="focus-illustration focus-illustration--campaign"
      viewBox="-18 -10 98 196"
      aria-hidden="true"
      focusable="false"
    >
      <g transform="rotate(7 28 88)">
        <path fill="var(--ink)" d="M15 49q15 6 30-1l-8 125q-4 8-12 2Z" />
        <path fill="var(--peach)" d="m25 105 12-1-4 62-5 2Z" />
        <path className="nib" d="m29 112 1 46" />
        <path
          fill="var(--paper)"
          d="M10 53C-6 39-1 12 13 4c19-12 43 1 45 20 3 14-5 29-15 34Z"
        />
        <g fill="none" strokeWidth="1.15">
          <path d="M4 18q23 12 49-4M2 23q28 13 54-3M2 29q27 13 55-3M3 35q26 13 53-2M6 42q26 10 47-3M11 48q22 7 37-2" />
          <path d="M16 5Q-1 28 16 50M22 2Q8 27 23 52M29 1q-7 24 2 53M35 1q4 25 2 51M41 4q10 20 2 44M47 7q11 17 4 33" />
        </g>
        <path fill="var(--blush)" d="M6 39q24 12 49-5l-1 7q-21 16-45 6Z" />
        <path
          fill="var(--paper)"
          d="m4 61 36-5 15 7-2 27-35 9-14-9Z"
        />
        <path fill="var(--rose)" d="m4 61 14 8v30L4 90Z" />
        <path className="nib" d="m18 69 37-6" />
        <path
          fill="none"
          stroke="var(--rose)"
          strokeWidth="2.4"
          d="m26 82 1-4m4 6 1-12m4 10 1-10m4 8 .5-6m4 4 .5-3"
        />
      </g>
    </svg>
  );
}

const OBJECTS = {
  branding: SwatchesObject,
  content: CameraObject,
  marketing: PhoneObject,
  campaign: MicrophoneObject,
};

export function DisciplineIllustration({ id }) {
  const Illustration = OBJECTS[id] || SwatchesObject;
  return <Illustration />;
}

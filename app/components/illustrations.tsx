export function Sunrise() {
  return <svg aria-hidden="true" width="48" height="30" viewBox="0 0 48 30" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none">
    <path d="M1 23c5-1 10-5 14-5 6 0 13 7 27 8M6 27c10-6 15-2 21 1M24 21c7-3 10-9 16-6l7 3M31 22c7-4 9-3 15 0"/>
    <path d="M16 15a8 8 0 0 1 15.7-.9M24 4V1M18 5.5l-1.5-3M13 10l-3-2M11 15H7m23-9 1.6-3M35 10l3-2"/>
  </svg>
}

const drawings = {
  ride: <>
    <path d="M8 30H5l-1-9h4l1 5m39 4h3l1-9h-4l-1 5M11 20l1-8q1-5 7-5h18q6 0 7 5l1 8m-34-7Q28 10 45 13M24 6V4h8v2"/>
    <path d="M9 25l2-8q1-2 4-2h26q3 0 4 2l2 8v10q0 4-4 4h-8M21 39h-8q-4 0-4-4V25Zm5-1 2-8m24 8-2-8m-12 8 6-5m-16 6-1 4h26l-1-4M12 39v4q0 2 2 2h4q2 0 2-2v-4m16 0v4q0 2 2 2h4q2 0 2-2v-4M22 41v-3a6 5 0 0 1 12 0v3zM25 41v6h6v-6"/>
    <circle cx="15.5" cy="34" r="2.5"/><circle cx="40.5" cy="34" r="2.5"/>
    <path d="M3 47h18m14 0h18"/><path d="M24 8.8h8M12 27.5h6m20 0h6" strokeWidth="2.3" stroke="var(--ochre)"/>
  </>,
  pickup: <>
    <path d="M28 37c-3-6-13-14-13-22a13 13 0 1 1 26 0c0 8-10 16-13 22Z"/>
    <circle cx="28" cy="15" r="5.6" stroke="var(--ochre)" strokeWidth="2"/>
    <path d="m17 26-6-1-8 18 15 4 19-5 15 4-6-18-7-2M18 46l3-14m14-1 2 11"/>
    <path d="M9 40q3-11 11-5t13 1q6-6 13 2" strokeDasharray="2 3"/>
  </>,
  route: <>
    <path d="M3 27 16 12l9 10 8-8 19 15M10 19l6 1 3-3M28 19l5 2 3-4M15 28l14-1c8-.5 10 2 5 4L19 36c-9 3-8 6-4 11M29 47c-20-8 30-10 12-18M3 47h49"/>
    <path stroke="var(--ochre)" d="M24 14a9 9 0 0 1 17-1M31 4V1m-8 6-2-2m18 0 2-2m2 7 3-1"/>
    <path d="M6 39v-9m-3 5 3-6 3 6M46 42V32m-3 6 3-7 4 7M4 43h3m33-1h10"/>
  </>,
  chat: <>
    <path d="M31 34q-5 1-12-1L8 39l2-10a14 14 0 0 1-6-11C4 9 13 3 24 3s20 7 20 15-6 14-13 16Z"/>
    <path d="M45 22q7 4 7 11c0 4-1 6-4 9l2 6-9-4c-11 3-20-1-22-8"/>
    <path stroke="var(--ochre)" strokeWidth="2" d="M17 18h.5m6.5 0h.5m6.5 0h.5"/>
    <path d="M24 25c-3-2-10-6-10-10 0-6 7-7 10-2 3-5 10-4 10 2 0 4-7 8-10 10Z" fill="var(--ivory)" stroke="var(--ochre)"/>
  </>
};

export function Sketch({name}:{name:keyof typeof drawings}){
 return <svg aria-hidden="true" width="56" height="50" viewBox="0 0 56 50" className="sketch" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" fill="none">{drawings[name]}</svg>
}

export function Postmark() {
  return <div className="postmark" aria-hidden="true">
    <svg width="132" height="132" viewBox="0 0 132 132" fill="currentColor">
      <defs>
        <path id="postmark-top" d="M14 66a52 52 0 0 1 104 0"/>
        <path id="postmark-bottom" d="M7 66a59 59 0 0 0 118 0"/>
      </defs>
      <circle cx="66" cy="66" r="64" fill="none" stroke="currentColor"/>
      <circle cx="66" cy="66" r="45" fill="none" stroke="currentColor" strokeDasharray="1 3"/>
      <text textAnchor="middle"><textPath href="#postmark-top" startOffset="50%">THEO TUK TUK TOURS</textPath></text>
      <text textAnchor="middle"><textPath href="#postmark-bottom" startOffset="50%">KANDY • SRI LANKA</textPath></text>
      <circle cx="11" cy="66" r="2"/><circle cx="121" cy="66" r="2"/>
    </svg>
    <Sketch name="ride"/>
  </div>
}

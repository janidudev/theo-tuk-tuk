const symbols = {
  arrow: <path d="M3 12h18m-7-7 7 7-7 7" />,
  external: <path d="M5 19 19 5M6 5h13v13" />,
  menu: <path d="M2 6h20M2 12h20M2 18h20" />,
  close: <path d="m5 5 14 14M5 19 19 5" />,
  expand: <path d="M4 10V4h6m4 0h6v6M4 14v6h6m4 0h6v-6" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M12 6v6l4 2" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10c0 6-8 12.5-8 12.5S4 16 4 10a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="2.9" />
    </>
  ),
  route: (
    <>
      <circle cx="5" cy="6" r="3" />
      <circle cx="19" cy="18" r="3" />
      <path d="M8 6h10a3 3 0 1 1 0 6H6a3 3 0 1 0 0 6h10" />
    </>
  ),
  chat: (
    <>
      <path d="M21 11.5a9 9 0 0 1-13 8L2 21l1.6-5A9 9 0 1 1 21 11.5Z" />
      <path d="M8 10h8m-8 4h5" />
    </>
  ),
  guide: (
    <>
      <circle cx="12" cy="7" r="4.5" />
      <path d="M3 21a9 8 0 0 1 18 0" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M21.8 11.8A9.8 9.8 0 0 1 7.3 20.4L2 22l1.5-5.4a9.8 9.8 0 1 1 18.3-4.8Z" />
      <path
        stroke="none"
        fill="currentColor"
        d="M9.22 6.72c-.23-.55-.46-.56-.69-.57h-.58c-.32 0-.63.11-.86.38-.33.36-1.16 1.15-1.16 2.8s1.2 3.24 1.36 3.47c.17.23 2.37 3.78 5.85 5.1 2.9 1.1 3.56.66 4.2.6.7-.08 2.06-.89 2.35-1.76.27-.86.27-1.63.19-1.77-.08-.15-.32-.22-.67-.39-.35-.18-2.05-1.01-2.36-1.13-.32-.11-.55-.17-.78.18-.23.34-.89 1.13-1.09 1.36-.2.23-.4.26-.75.08a9.47 9.47 0 0 1-2.78-1.71 10.46 10.46 0 0 1-1.93-2.4c-.2-.34-.02-.53.15-.7.15-.16.35-.4.52-.61.17-.2.23-.34.34-.57.12-.23.06-.43-.02-.61Z"
        transform="translate(.95 .85) scale(.87)"
      />
    </>
  ),
};

export function Icon({
  name,
  size = 20,
  className,
}: {
  name: keyof typeof symbols;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {symbols[name]}
    </svg>
  );
}

// Lotus petals inspired by the carved stonework at Kandyan temple entrances.
export function Lotus() {
  return (
    <svg
      className="lotus"
      aria-hidden="true"
      viewBox="0 0 52 32"
      width="38"
      height="26"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.65"
      fill="none"
    >
      <path d="M26 27Q14 16 26 2Q38 16 26 27ZM20 13Q15 7 8 7Q9 23 26 27Q43 23 44 7Q37 7 32 13M10 16Q6 14 2 15Q7 29 26 27Q45 29 50 15Q46 14 42 16M16 30h20" />
    </svg>
  );
}

// Official Tripadvisor Ollie emblem on TripGreen (#34E0A1) circle.
export function TripadvisorBadge({ size = 32 }: { size?: number }) {
  return (
    <svg
      className="ta-ollie"
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
    >
      <circle cx="20" cy="20" r="20" fill="#34E0A1" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        fill="#002B11"
        d="M32.47 16.58L34.7 14.1h-5.05A16.7 16.7 0 0 0 20 11.4c-3.56 0-6.92.98-9.65 2.7H5.3l2.23 2.48a6.75 6.75 0 0 0 5.93 11.3c1.9 0 3.63-.79 4.86-2.06L20 27.66l1.68-1.84a6.75 6.75 0 1 0 10.79-9.24Zm-19.01 9.03a4.48 4.48 0 1 1 0-8.96 4.48 4.48 0 0 1 0 8.96Zm6.54-4.73c0-2.96-2.16-5.48-5.08-6.4a14.4 14.4 0 0 1 10.16 0c-2.92.92-5.08 3.44-5.08 6.4Zm6.54 4.73a4.48 4.48 0 1 1 0-8.96 4.48 4.48 0 0 1 0 8.96Z"
      />
      <circle cx="13.46" cy="21.13" r="2.22" fill="#002B11" />
      <circle cx="26.54" cy="21.13" r="2.22" fill="#002B11" />
    </svg>
  );
}

export function Tripadvisor({ size = 30 }: { size?: number }) {
  return (
    <span className="trip-brand">
      <TripadvisorBadge size={size} />
      Tripadvisor
    </span>
  );
}
const PATHS = {
  arrow: "M5 12h14M13 6l6 6-6 6",
  left: "M15 5l-7 7 7 7",
  right: "M9 5l7 7-7 7",
  down: "M5 9l7 7 7-7",
  check: "M5 12.5l4.5 4.5L19 7.5",
  close: "M6 6l12 12M18 6L6 18",
  menu: "M4 7h16M4 12h16M4 17h16",
  user: "M12 12a4 4 0 100-8 4 4 0 000 8zM4 20c1-4 4.5-5.5 8-5.5s7 1.5 8 5.5",
  book: "M4 5.5C7 4 10 4.3 12 6c2-1.7 5-2 8-.5V19c-3-1.4-6-1.2-8 .5-2-1.7-5-1.9-8-.5V5.5zM12 6v13.5",
  calendar: "M5 6h14a1 1 0 011 1v12a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1zM4 10.5h16M8.5 3.5v4M15.5 3.5v4",
  award: "M12 14a5.5 5.5 0 100-11 5.5 5.5 0 000 11zM8.5 13L7 21l5-2.6L17 21l-1.5-8",
  receipt: "M6 3.5h12V21l-2.4-1.6L13.2 21 12 20l-1.2 1-2.4-1.6L6 21V3.5zM9 8h6M9 12h6",
  logout: "M10 4H5.5A1.5 1.5 0 004 5.5v13A1.5 1.5 0 005.5 20H10M15 8l4 4-4 4M19 12H9.5",
  copy: "M9 9h10v11H9zM5 15V4h10",
  pin: "M12 21c4.5-4.6 7-8 7-11a7 7 0 10-14 0c0 3 2.5 6.4 7 11zM12 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z",
  clock: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5.5l3.5 2",
  info: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 11v5.5M12 7.6v.2",
  warn: "M12 4l9 16H3l9-16zM12 10v4.5M12 17.2v.2",
  lock: "M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 017 0v3",
  plus: "M12 5v14M5 12h14",
  minus: "M6 12h12",
  trash: "M5 7h14M9.5 7V4.5h5V7M7 7l1 13h8l1-13",
  file: "M7 3.5h7l4 4V20a.5.5 0 01-.5.5h-10A.5.5 0 017 20V3.5zM14 3.5V8h4M10 12.5h5M10 16h5",
  play: "M8 5.5v13l10.5-6.5L8 5.5z",
  pause: "M8 5v14M16 5v14",
  chat: "M4 5h16v11H11l-4.5 4V16H4V5zM8 9.2h8M8 12.3h5",
  star: "M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8L12 3.5z",
  heart: "M12 20S4 15 4 9.2A4.2 4.2 0 0112 7a4.2 4.2 0 018 2.2C20 15 12 20 12 20z",
  target: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 16.5a4.5 4.5 0 100-9 4.5 4.5 0 000 9zM12 12h.01",
  users: "M9 11.5a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM2.5 19.5c.6-3.6 3.2-5 6.5-5s5.9 1.4 6.5 5M16 5a3.3 3.3 0 010 6.3M18 14.8c2 .6 3.2 2.1 3.5 4.7",
  bulb: "M9.5 17.5h5M10 20.5h4M12 3.5a6 6 0 00-3.7 10.7c.8.7 1.2 1.4 1.2 2.3h5c0-.9.4-1.6 1.2-2.3A6 6 0 0012 3.5z",
  globe: "M12 21a9 9 0 100-18 9 9 0 000 18zM3.5 12h17M12 3c2.6 2.6 3.8 5.6 3.8 9S14.600 18.400 12 21c-2.600-2.600-3.800-5.600-3.800-9S9.400 5.600 12 3z",
  truck: "M3 6h11v10H3zM14 9.500h4l3 3.500v3h-7M7 19a1.800 1.800 0 100-3.600A1.800 1.800 0 007 19zM17 19a1.800 1.800 0 100-3.600 1.800 1.800 0 000 3.600z",
  video: "M4 6.500h11v11H4zM15 10.500l5-3v9l-5-3",
  mouse: "M12 3.500a5 5 0 015 5v7a5 5 0 01-10 0v-7a5 5 0 015-5zM12 7.500v3",
  download: "M12 4v11M7 10.500l5 5 5-5M5 20h14",
  upload: "M12 16V5M7 9.500l5-5 5 5M5 20h14",
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, className = "size-5" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`} aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}

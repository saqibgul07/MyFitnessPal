function Icon({ name, size = 20 }) {
  const paths = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    bolt: <path d="m13 2-3 8h7l-6 12 2-9H6l7-11Z" />,
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    close: <><path d="m18 6-12 12" /><path d="m6 6 12 12" /></>,
    flame: <path d="M12 22c4.2 0 7-2.8 7-6.5 0-3.1-1.6-5.3-5-8.5.2 2.4-.8 3.6-2 4.2C11.7 7.5 10 4.7 8 3c.4 4.4-4 7.4-4 12.2C4 19 7.1 22 12 22Z" />,
    fork: <><path d="M4 3v7a3 3 0 0 0 6 0V3" /><path d="M7 3v18" /><path d="M20 3v18" /><path d="M20 3c-3.2 2-4 5-4 8h4" /></>,
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v12h14V9" /><path d="M9 21v-7h6v7" /></>,
    menu: <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>,
    person: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    play: <path d="m8 5 12 7-12 7V5Z" />,
    plus: <><path d="M12 5v14" /><path d="M5 12h14" /></>,
    trend: <><path d="m3 17 6-6 4 4 8-8" /><path d="M14 7h7v7" /></>,
    water: <path d="M12 22a7 7 0 0 0 7-7c0-4-7-13-7-13S5 11 5 15a7 7 0 0 0 7 7Z" />,
  }

  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  )
}

export default Icon

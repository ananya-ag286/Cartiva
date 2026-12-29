const paths = {
  moon: 'M21 14A9 9 0 0110 3a9.2 9.2 0 1011 11Z',
  sun: 'M17 12a5 5 0 11-10 0 5 5 0 0110 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4L19 5',
  heart: 'M12 21 3 12C-2 5 7 0 12 6 17 0 26 5 21 12Z',
  search: 'M18 10a8 8 0 11-16 0 8 8 0 0116 0M16 16l6 6',
  cart: 'M2 3h3l3 13h11l3-9H6 M10 20a1 1 0 11-2 0 1 1 0 012 0 M20 20a1 1 0 11-2 0 1 1 0 012 0',
}
export default function Icon({ name }) {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  )
}

const base = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' }
const I = (d, extra) => function Icon({ size, className }) {
  return <svg {...base} {...(size ? { width: size, height: size } : {})} className={className} aria-hidden="true">{d}{extra}</svg>
}
export const Bag = I(<><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>)
export const Search = I(<><circle cx="11" cy="11" r="6" /><path d="m20 20-4-4" /></>)
export const Menu = I(<><path d="M4 8h16M4 16h16" /></>)
export const Close = I(<><path d="M6 6l12 12M18 6 6 18" /></>)
export const Arrow = I(<><path d="M4 12h16M14 6l6 6-6 6" /></>)
export const Plus = I(<><path d="M12 5v14M5 12h14" /></>)
export const Trash = I(<><path d="M5 7h14M10 7V5h4v2M7 7l1 13h8l1-13" /></>)
export const Check = I(<><path d="m5 12 5 5 9-10" /></>)
export const Home = I(<><path d="M4 11 12 4l8 7v9H4v-9Z" /><path d="M10 20v-6h4v6" /></>)
export const Hanger = I(<><path d="M12 8V6.5A2 2 0 1 0 10 5" /><path d="m12 8-8 6a1 1 0 0 0 .6 1.8h14.8a1 1 0 0 0 .6-1.8L12 8Z" /></>)
export const Tag = I(<><path d="M3 12V4h8l10 10-8 8L3 12Z" /><circle cx="7.5" cy="8.5" r="1" /></>)
export const Box = I(<><path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5v-9Z" /><path d="m3 7.5 9 4.5 9-4.5M12 12v9" /></>)
export const Gear = I(<><circle cx="12" cy="12" r="3" /><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4" /></>)
export const Back = I(<><path d="M20 12H4M10 6l-6 6 6 6" /></>)
export const Image = I(<><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="1.5" /><path d="m4 18 5-5 4 4 3-3 4 4" /></>)
export const WhatsApp = ({ size = 24, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35M12.05 21.79a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.89-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 7c0 5.45-4.44 9.88-9.89 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.9 11.9 0 0 0 5.69 1.45c6.55 0 11.89-5.34 11.9-11.89 0-3.18-1.24-6.17-3.49-8.41Z" />
  </svg>
)
export const Instagram = I(<><rect x="4" y="4" width="16" height="16" rx="4.5" /><circle cx="12" cy="12" r="3.6" /><circle cx="16.8" cy="7.2" r=".6" fill="currentColor" /></>)
export const Facebook = I(<><path d="M14 8h2V4.5h-2.5A3.5 3.5 0 0 0 10 8v2H8v3.5h2V21h3.5v-7.5H16l.5-3.5h-3V8.5c0-.3.2-.5.5-.5Z" /></>)

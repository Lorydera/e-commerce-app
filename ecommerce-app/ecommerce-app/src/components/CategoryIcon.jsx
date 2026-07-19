const paths = {
  phone: (
    <>
      <rect x="7" y="3" width="10" height="18" rx="2" />
      <path d="M11 18h2" />
    </>
  ),
  computer: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="1" />
      <path d="M8 20h8M12 16v4" />
    </>
  ),
  watch: (
    <>
      <rect x="7" y="7" width="10" height="10" rx="2" />
      <path d="M9 3h6M9 21h6M12 10v2h2" />
    </>
  ),
  camera: (
    <>
      <path d="M4 8h3l2-2h6l2 2h3v11H4z" />
      <circle cx="12" cy="13" r="3.2" />
    </>
  ),
  headphones: (
    <>
      <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
      <rect x="3" y="14" width="4" height="6" rx="1.5" />
      <rect x="17" y="14" width="4" height="6" rx="1.5" />
    </>
  ),
  audio: (
    <>
      <path d="M3 7h4l4-4v18l-4-4H3z" />
      <path d="M13 9a5 5 0 0 1 0 6" />
      <path d="M15 5a8 8 0 0 1 0 14" />
    </>
  ),
  gaming: (
    <>
      <rect x="3" y="9" width="18" height="9" rx="4" />
      <path d="M8 12.5h0M8 15h0M7 13.75h2M16 12.5h1.5M18.5 12.5h0" />
    </>
  ),
};

export default function CategoryIcon({ icon, ...props }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
      {paths[icon] || null}
    </svg>
  );
}

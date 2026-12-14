export default function Logo() {
  return (
    <svg className="logo__mark" viewBox="0 0 32 32" aria-hidden="true">
      <path
        d="M16 3 27 9.5v13L16 29 5 22.5v-13z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* </> code symbol */}
      <path
        d="M12 12.5 9 16l3 3.5M20 12.5l3 3.5-3 3.5M17.6 11.2l-3.2 9.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

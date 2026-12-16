// Renders a resume bullet: a plain string, or a [label, text] pair with the label in bold.
export default function Point({ value }) {
  if (typeof value === 'string') return <li>{value}</li>;
  const [label, text] = value;
  return (
    <li>
      <b>{label}:</b> {text}
    </li>
  );
}

export const pointKey = (p) => (typeof p === 'string' ? p : p[0]);

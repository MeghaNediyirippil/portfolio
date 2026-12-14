export default function SectionHead({ eyebrow, icon: Icon, title, aside }) {
  return (
    <div className="section-head">
      <div>
        <span className="pill pill--sm">
          <Icon /> {eyebrow}
        </span>
        <h2>{title}</h2>
      </div>
      {aside}
    </div>
  );
}

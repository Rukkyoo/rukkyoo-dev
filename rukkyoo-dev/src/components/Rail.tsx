export function Rail() {
  return (
    <div className="rail" data-rail aria-hidden="true">
      <span className="rail__pipe" />
      <span className="rail__fill" data-rail-fill>
        <span className="rail__dash" data-dash />
      </span>
      <span className="rail__front" data-rail-front>
        <span className="rail__arrow" />
        <span className="rail__tag" data-front-tag>S-01</span>
      </span>
    </div>
  );
}

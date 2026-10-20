export function Bubble({ tag, className = '' }: { tag: string; className?: string }) {
  const [letters, number] = tag.split('-');
  return (
    <span className={`bubble ${className}`} aria-hidden="true">
      <b>{letters}</b>
      <i>{number}</i>
    </span>
  );
}

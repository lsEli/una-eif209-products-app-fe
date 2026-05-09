export function ProductTags({ tags = [] }) {
  if (!tags.length) {
    return <span className="muted">Sin etiquetas</span>;
  }

  return tags.map((tag) => (
    <span className="badge" key={tag.id ?? tag.name}>
      {tag.name}
    </span>
  ));
}

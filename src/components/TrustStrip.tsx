import { trustItems } from "@/lib/site";

export function TrustStrip() {
  const items = trustItems.filter((item) => item.published);
  return (
    <div className="grid-3">
      {items.map((item) => (
        <article key={item.id} className="card-dark">
          <h3>{item.label}</h3>
          <p>{item.detail}</p>
        </article>
      ))}
    </div>
  );
}

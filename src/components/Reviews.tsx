import { reviewsConfig } from "@/lib/site";

export function Reviews() {
  if (reviewsConfig.enabled) return null;
  return (
    <aside className="card-dark">
      <h2 style={{ fontSize: "1.3rem" }}>{reviewsConfig.heading}</h2>
      <p>{reviewsConfig.body}</p>
    </aside>
  );
}

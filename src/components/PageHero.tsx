import { Breadcrumbs } from "@/components/Breadcrumbs";

export function PageHero({
  kicker,
  title,
  intro,
  crumbs,
}: {
  kicker?: string;
  title: string;
  intro: string;
  crumbs: { name: string; path: string }[];
}) {
  return (
    <section className="page-hero">
      <div className="wrap">
        <Breadcrumbs items={crumbs} />
        {kicker ? <p className="kicker">{kicker}</p> : null}
        <h1>{title}</h1>
        <p className="lead">{intro}</p>
      </div>
    </section>
  );
}

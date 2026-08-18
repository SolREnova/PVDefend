import Link from "next/link";
import { ctas } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="section section-paper">
      <div className="wrap">
        <h1>Page not found</h1>
        <p className="lead">That address is not on the PVDEFEND site. Try the homepage or book a free check.</p>
        <p>
          <Link className="btn btn-gold" href="/">
            Home
          </Link>{" "}
          <Link className="btn btn-ghost-dark" href={ctas.primary.href}>
            Free solar check
          </Link>
        </p>
      </div>
    </section>
  );
}

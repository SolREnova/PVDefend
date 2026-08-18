import Link from "next/link";

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      {items.map((item, index) => (
        <span key={item.path}>
          {index > 0 ? " / " : ""}
          {index === items.length - 1 ? (
            <span>{item.name}</span>
          ) : (
            <Link href={item.path}>{item.name}</Link>
          )}
        </span>
      ))}
    </nav>
  );
}

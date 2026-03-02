import Link from "next/link";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-surface-400">
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-2">
          {i > 0 && <span className="text-surface-600">/</span>}
          {item.href ? (
            <Link href={item.href} className="hover:text-accent transition-colors focus:outline-none focus:ring-2 focus:ring-accent/50 focus:ring-offset-2 focus:ring-offset-surface-900 rounded px-0.5">
              {item.label}
            </Link>
          ) : (
            <span className="text-surface-300">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

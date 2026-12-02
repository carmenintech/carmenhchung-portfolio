type Page = "home" | "work";

const LINKS: { label: string; href: string; page?: Page }[] = [
  { label: "Home", href: "/", page: "home" },
  { label: "About", href: "/#about" },
  { label: "Work", href: "/work", page: "work" },
  { label: "Contact", href: "#contact" },
];

export function Nav({ current }: { current: Page }) {
  return (
    <nav aria-label="Main" className="nav">
      {LINKS.map((l) => (
        <a
          key={l.label}
          href={l.href}
          className="nav-link"
          aria-current={l.page === current ? "page" : undefined}
        >
          {l.label}
        </a>
      ))}
    </nav>
  );
}

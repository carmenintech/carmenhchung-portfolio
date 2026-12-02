const SOCIALS = [
  { label: "X", href: "https://x.com/carmenintech" },
  { label: "Substack", href: "https://thisweekintech.substack.com/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/carmenchung/" },
  { label: "GitHub", href: "https://github.com/carmenintech" },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-mark">Carmen Chung</div>
      <nav aria-label="Social links" className="footer-socials">
        {SOCIALS.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
            {s.label}
          </a>
        ))}
      </nav>
    </footer>
  );
}

import { Link } from "react-router-dom";

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sophiaygarza", // update with your URL
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: "https://github.com/sophiay70", // update with your URL
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    ),
  },
  {
    label: "itch.io",
    href: "https://sophiay70.itch.io/",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M3.13 1.338C2.08 1.96.02 4.328 0 4.95v1.03c0 1.303 1.22 2.45 2.325 2.45 1.33 0 2.436-1.102 2.436-2.41 0 1.308 1.07 2.41 2.4 2.41 1.328 0 2.362-1.102 2.362-2.41 0 1.308 1.104 2.41 2.432 2.41h.024c1.328 0 2.432-1.102 2.432-2.41 0 1.308 1.034 2.41 2.363 2.41 1.33 0 2.4-1.102 2.4-2.41 0 1.308 1.106 2.41 2.435 2.41C22.78 8.43 24 7.282 24 5.98V4.95c-.02-.622-2.08-2.99-3.13-3.612C19.948 1.338 12 1 12 1S4.052 1.338 3.13 1.338zM8.5 10.9v.02c-.386 2.256-.696 4.512-.827 6.788-.13 2.276-.027 4.558.327 6.82C9.17 24.44 10.477 24 12 24c1.523 0 2.832.44 3.996-.472.354-2.262.457-4.544.327-6.82-.13-2.276-.44-4.532-.827-6.788v-.02c-.4-.03-.8-.06-1.2-.06H9.7c-.4 0-.8.03-1.2.06z" />
      </svg>
    ),
  },
];

function Footer() {
  return (
    <footer>
      <span className="footer-copy">© 2026 Sophia Ygarza</span>

      <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
        <Link to="/" className="footer-copy" style={{ textDecoration: "none" }}>Home</Link>
        <Link to="/about" className="footer-copy" style={{ textDecoration: "none" }}>About</Link>
        <Link to="/projects" className="footer-copy" style={{ textDecoration: "none" }}>Projects</Link>
        <Link to="/contact" className="footer-copy" style={{ textDecoration: "none" }}>Contact</Link>
      </div>

      <div className="footer-icons">
        {socialLinks.map(({ label, href, icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            className="footer-icon"
            aria-label={label}
          >
            {icon}
          </a>
        ))}
      </div>
    </footer>
  );
}

export default Footer;

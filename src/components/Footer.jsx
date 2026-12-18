/* =============================================================================
   Footer.jsx
   Contact block: big email link, social profiles and the copyright line.
   Like the Navbar, `page` sets the class prefix (e.g. "home__footer").
   ============================================================================= */

export default function Footer({ page = "home", bandName = "Boccanegra", email = "", socials = [] }) {
  // Calculated at build time — it updates on the next deploy
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className={`${page}__footer`}>
      <span className={`${page}__footer-label`}>04 — Contact</span>

      {email && (
        <a href={`mailto:${email}`} className={`${page}__footer-email`}>
          {email}
        </a>
      )}

      {/* Social links open in a new tab */}
      <ul className={`${page}__footer-socials`}>
        {socials.map((social) => (
          <li key={social.label}>
            <a
              href={social.href}
              className={`${page}__footer-social`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {social.label}
            </a>
          </li>
        ))}
      </ul>

      <div className={`${page}__footer-bottom`}>
        <span>
          © {currentYear} {bandName}
        </span>
        <a href="#top" className={`${page}__footer-social`}>
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}

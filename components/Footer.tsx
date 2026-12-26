import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <Link className="footer-logo" href="/" aria-label="The Pasta Boutique, home">
              <img src="/brand/logo_wordmark_black.png" alt="The Pasta Boutique" width={1600} height={234} />
            </Link>
            <p className="footer-tag">Independent buying guides for pasta, cutlery and home ovens.</p>
          </div>
          <div className="footer-col">
            <h2>Sections</h2>
            <ul>
              <li><Link href="/category/pasta/">Pasta Machines</Link></li>
              <li><Link href="/category/knives/">Cutlery &amp; Knives</Link></li>
              <li><Link href="/category/ovens/">Pizza &amp; Ovens</Link></li>
              <li><Link href="/category/boards/">Boards &amp; Tools</Link></li>
              <li><Link href="/category/care/">Care Guides</Link></li>
              <li><Link href="/comparisons/">Comparisons</Link></li>
              <li><Link href="/finder/">Equipment Finder</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h2>About the Site</h2>
            <ul>
              <li><Link href="/about/">About</Link></li>
              <li><Link href="/editorial-standards/">Editorial Standards</Link></li>
              <li><Link href="/affiliate-disclosure/">Affiliate Disclosure</Link></li>
              <li><Link href="/privacy-policy/">Privacy Policy</Link></li>
              <li><Link href="/cookie-policy/">Cookie Policy</Link></li>
              <li><Link href="/contact/">Contact</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="disclosure">
            As an Amazon Associate I earn from qualifying purchases. The Pasta Boutique may also earn commissions from other affiliate links at no extra cost to you. See our{" "}
            <Link href="/affiliate-disclosure/">Affiliate Disclosure</Link>.
          </p>
          <p className="copyright">© 2026 The Pasta Boutique · thepastaboutique.com</p>
        </div>
      </div>
    </footer>
  );
}

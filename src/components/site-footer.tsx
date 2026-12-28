import Link from "next/link";
import { brand } from "@/lib/brand";
import { Icon } from "./icon";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-shell footer-main">
        <div className="footer-intro">
          <Link className="footer-wordmark" href="/" aria-label={`${brand.name} home`}>
            <span className="wordmark-mark">S</span>
            <span>{brand.name}</span>
          </Link>
          <p>Creative technology and AI solutions for businesses, startups, creators, and entrepreneurs.</p>
        </div>
        <div className="footer-links">
          <div>
            <p className="footer-label">Explore</p>
            <Link href="/services">Services</Link>
            <Link href="/portfolio">Portfolio</Link>
            <Link href="/about">About</Link>
            <Link href="/start-project">Start a project</Link>
          </div>
          <div>
            <p className="footer-label">Follow</p>
            <a href={brand.social.instagram} target="_blank" rel="noopener noreferrer">
              Instagram <span>↗</span>
            </a>
            <a href={brand.social.youtube} target="_blank" rel="noopener noreferrer">
              YouTube <span>↗</span>
            </a>
            <Link href="/privacy">Privacy notice</Link>
          </div>
        </div>
      </div>
      <div className="page-shell footer-bottom">
        <span>© {new Date().getFullYear()} {brand.name}</span>
        <span>{brand.tagline}</span>
        <Link href="/start-project" className="footer-backtop">
          Have an idea? <Icon name="arrow" size={15} />
        </Link>
      </div>
    </footer>
  );
}
import Link from "next/link";
import { links } from "@/lib/navigation";
import { offers, site } from "@/lib/site";
import { Icon } from "./icons";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Link
              href="/"
              className="brand"
              aria-label="Theo Tuk Tuk Tours home"
            />
            <p>{site.location}</p>
            <a
              href={`https://wa.me/${site.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="whatsapp" /> {site.whatsappDisplay}
            </a>
          </div>
          <div>
            <h2>Explore</h2>
            {links.map(([label, href]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </div>
          <div>
            <h2>Our tours</h2>
            {offers.map((t) => (
              <Link key={t.slug} href={`/services/${t.slug}`}>
                {t.title}
              </Link>
            ))}
          </div>
          <div>
            <h2>Plan your visit</h2>
            <Link href="/#booking">Tour enquiry</Link>
            <Link href="/#faq">FAQs</Link>
            <a
              href={site.tripadvisorUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Tripadvisor <Icon name="external" size={14} />
            </a>
            <a
              href={site.tripadvisorWriteUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Write a review <Icon name="external" size={14} />
            </a>
          </div>
        </div>
        <div className="endline">
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          <Link href="/enquire#privacy">Enquiry privacy</Link>
          <Link href="/#faq">Booking &amp; cancellations</Link>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}

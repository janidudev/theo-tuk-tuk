import { Photo } from "./photo";
import Link from "next/link";
import { offers, site } from "@/lib/site";
import { faqItems, kandyDestinations, type Tour } from "@/lib/home-data";

import { Icon, Lotus, Tripadvisor } from "./icons";
import { Sketch, Postmark } from "./illustrations";
import { AboutStory } from "./about-story";

export function WhatsApp({ outline = false }: { outline?: boolean }) {
  return (
    <a
      className={outline ? "btn ghost" : "btn primary"}
      href={`https://wa.me/${site.whatsappNumber}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Icon name="whatsapp" size={21} />
      <span><span className="chat-label">Chat on </span>WhatsApp</span>
    </a>
  );
}
export function PageHero({
  image,
  alt,
  label,
  title,
  position,
  children,
}: {
  image: string;
  alt: string;
  label: string;
  title: string;
  position?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="banner">
      <Photo
        src={image}
        alt={alt}
        sizes="100vw"
        style={{ objectPosition: position }}
        loading="eager"
        fetchPriority="high"
      />
      <div className="wrap">
        <div className="eyeline">
          <Lotus />
          {label}
        </div>
        <h1>{title}</h1>
        {children}
      </div>
    </section>
  );
}

export function Trust() {
  return (
    <div className="trust">
      <ul className="wrap">
        {(
          [
            ["ride", "Local guide", "Ride with Theo in Kandy"],
            ["pickup", "Hotel pickup", "Available on request"],
            ["route", "Flexible routes", "Choose your stops"],
            ["chat", "Direct contact", "Plan with Theo on WhatsApp"],
          ] as const
        ).map(([name, label, copy]) => (
          <li key={name}>
            <Sketch name={name}/>
            <div><strong>{label}</strong><span>{copy}</span></div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function TourName({ tour }: { tour: Tour }) {
  return (
    <>
      {tour.title}
      {tour.slug === "tea-and-countryside-tour" && (
        <span className="sample">Sample route</span>
      )}
    </>
  );
}

export function TourCards({ tours = offers }: { tours?: readonly Tour[] }) {
  return (
    <div className="tours">
      {tours.map((tour) => (
        <article className="tour" key={tour.slug}>
          <div className="photo">
            <Photo
              src={tour.image}
              alt={tour.imageAlt}
              sizes="(max-width: 720px) 94vw, (max-width: 1440px) 45vw, 694px"
              style={{ objectPosition: tour.objectPosition }}
            />
          </div>
          <div className="tour-body">
            <div className="eyeline">{tour.category}</div>
            <h3>
              <Link href={"/services/" + tour.slug}>
                <TourName tour={tour} />
              </Link>
            </h3>
            <p>{tour.description}</p>
            <div className="facts">
              <span>
                <Icon name="clock" size={17} />
                Duration · {tour.duration}
              </span>
              <span>
                <Icon name="pin" size={17} />
                {tour.pickup}
              </span>
            </div>
            <div className="tour-end">
              <Link
                href={"/services/" + tour.slug + "#booking"}
                aria-label={tour.pricing + " for " + tour.title}
              >
                {tour.pricing}
              </Link>
              <span>
                View itinerary <Icon name="arrow" size={18} />
              </span>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export function Compare() {
  return (
    <details id="pricing" className="compare">
      <summary>
        Compare all four tours
        <span className="plus" />
      </summary>
      <div className="comparison">
        <p>
          Theo confirms the total for your group, vehicle capacity, travel time
          and any separate entrance fees before you agree to a tour.
        </p>
        {offers.map((t) => (
          <div className="comparison-row" key={t.slug}>
            <Link href={"/services/" + t.slug}>
              <TourName tour={t} />
            </Link>
            <span>{t.destinations}</span>
            <span>
              {t.pickup}
              <br />
              Duration · {t.duration}
            </span>
            <Link
              className="line-link"
              href={"/services/" + t.slug + "#booking"}
            >
              {t.pricing} <Icon name="arrow" size={16} />
            </Link>
          </div>
        ))}
      </div>
    </details>
  );
}

export function Destinations({ all = false }: { all?: boolean }) {
  return (
    <section className="destinations" id="destinations">
      <div className="wrap section">
        <div className="section-heading">
          <div><div className="eyeline">Destinations</div>
            <h2>{all ? <>In and around <em>Kandy</em></> : <>Stops along <em>the way</em></>}</h2>
          </div>
          {all ? (
            <Link href="/services/custom-tuk-tuk-tour" className="line-link">
              Plan a custom route <Icon name="arrow" />
            </Link>
          ) : (
            <Link href="/destinations" className="line-link">
              All destinations <Icon name="arrow" />
            </Link>
          )}
        </div>
        <div className="dest-grid">
          {kandyDestinations.slice(0, all ? 6 : 3).map((place) => (
            <Link
              className="photo place"
              href={"/services/" + place.tour}
              key={place.slug}
              id={place.slug}
            >
              <Photo
                src={"/images/kandy/" + place.image}
                alt={place.alt}
                sizes="(max-width: 720px) 92vw, (max-width: 1440px) 32vw, 460px"
              />
              <div>
                <h3>
                  {place.title} <Icon name="external" />
                </h3>
                <p>{place.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Guide({ full = false }: { full?: boolean }) {
  return (
    <AboutStory id="about">
      <div className="guide-image">
        <div className="photo">
          <Photo
            src="/images/Theo/meet-theo.webp"
            alt="Theo smiling with travellers at a viewpoint overlooking Kandy Lake"
            sizes="(max-width: 820px) 92vw, 46vw"
          />
        </div>
        <Postmark />
      </div>
      <div className="story-col">
        <div className="eyeline story-item" style={{ "--d": "0ms" } as React.CSSProperties}>
          <Lotus />
          About Theo Tuk Tuk Tours
        </div>
        <h2 className="story-item" style={{ "--d": "90ms" } as React.CSSProperties}>
          Meet <em>Theo</em>
        </h2>
        <div className="story-motto" aria-label="Local journeys. Authentic experiences. Unforgettable memories.">
          <span className="story-beat" style={{ "--d": "180ms" } as React.CSSProperties}>
            Local journeys.
          </span>
          <span className="story-dot" aria-hidden="true" style={{ "--d": "270ms" } as React.CSSProperties} />
          <span className="story-beat" style={{ "--d": "330ms" } as React.CSSProperties}>
            Authentic experiences.
          </span>
          <span className="story-dot" aria-hidden="true" style={{ "--d": "420ms" } as React.CSSProperties} />
          <span className="story-beat" style={{ "--d": "480ms" } as React.CSSProperties}>
            Unforgettable memories.
          </span>
        </div>
        <div className="story-thread">
          <p className="story-item story-lead" style={{ "--d": "560ms" } as React.CSSProperties}>
            Discover the true beauty of Kandy with Theo Tuk Tuk Tours, your friendly local guide to Sri Lanka’s cultural heart.
          </p>
          <p className="story-item" style={{ "--d": "680ms" } as React.CSSProperties}>
            Based in Kandy, we offer private, personalised tuk tuk tours that take you beyond the usual tourist attractions, connecting you with Sri Lanka’s rich heritage, breathtaking landscapes, vibrant culture and everyday local life.
          </p>
          <p className="story-item" style={{ "--d": "800ms" } as React.CSSProperties}>
            From the sacred Temple of the Tooth and peaceful Kandy Lake to the Royal Botanical Gardens, scenic tea plantations, hidden waterfalls and traditional villages, every journey is designed around your interests and pace.
          </p>
          <p className="story-item" style={{ "--d": "920ms" } as React.CSSProperties}>
            Whether you’re visiting Kandy for the first time or looking to discover its hidden gems, Theo is here to make your experience comfortable, enjoyable and genuinely memorable. With local knowledge, warm Sri Lankan hospitality and a passion for sharing his hometown, every tour feels less like sightseeing and more like exploring with a local friend.
          </p>
        </div>
        <blockquote className="story-pledge story-item" style={{ "--d": "1040ms" } as React.CSSProperties}>
          <span>Come as a traveller.</span>{" "}
          <em>Explore like a local.</em>{" "}
          <span>Leave with memories that last a lifetime. 🇱🇰</span>
        </blockquote>
        <div className="story-cta story-item" style={{ "--d": "1160ms" } as React.CSSProperties}>
          {full ? (
            <WhatsApp />
          ) : (
            <Link href="/about" className="line-link">
              More about Theo <Icon name="arrow" />
            </Link>
          )}
        </div>
      </div>
    </AboutStory>
  );
}

export function Reviews() {
  return (
    <section className="reviews" id="reviews">
      <div className="wrap">
        <div>
          <Tripadvisor />
          <h2>In travellers’ <em>own words</em></h2>
          <p>Read about rides with Theo on his Tripadvisor page.</p>
        </div>
        <div className="actions">
          <a
            target="_blank"
            rel="noopener noreferrer"
            href={site.tripadvisorUrl}
            className="btn primary"
          >
            Read reviews <Icon name="external" size={17} />
          </a>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href={site.tripadvisorWriteUrl}
            className="line-link"
          >
            Write a review <Icon name="external" size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

export function FAQ() {
  return (
    <section className="wrap section split faq" id="faq">
      <div>
        <div className="eyeline">Common questions</div>
        <h2>Before <em>your ride</em></h2>
        <p>Have a question about your plans?</p>
        <Link href="/enquire" className="line-link">
          Ask Theo <Icon name="arrow" />
        </Link>
      </div>
      <div>
        {faqItems.map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <span className="plus" />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Invitation() {
  return (
    <section className="invitation">
      <Photo
        src="/images/kandy/lake-dusk.webp"
        alt="Sunset reflected on Kandy Lake"
        sizes="100vw"
      />
      <div className="wrap">
        <h2>Ready to explore <em>Kandy?</em></h2>
        <div className="actions">
          <Link href="/#booking" className="btn light">
            Plan your tour <Icon name="arrow" size={18} />
          </Link>
          <WhatsApp outline />
        </div>
      </div>
    </section>
  );
}

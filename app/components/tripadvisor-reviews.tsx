import { site } from "@/lib/site";
import { Icon, Tripadvisor, TripadvisorBadge } from "./icons";

type Review = {
  author: string;
  initials: string;
  tone: string;
  contributions: string;
  body: string;
  truncated?: boolean;
  visited: string;
  traveled: string;
  written: string;
};

const breakdown = [
  { label: "Excellent", count: 106, pct: 99.1 },
  { label: "Good", count: 1, pct: 2.5 },
  { label: "Average", count: 0, pct: 0 },
  { label: "Poor", count: 0, pct: 0 },
  { label: "Terrible", count: 0, pct: 0 },
] as const;

const reviews: readonly Review[] = [
  {
    author: "William van Dijk",
    initials: "WD",
    tone: "#205841",
    contributions: "11 contributions",
    body: "After 12 amazing days in Sri Lanka we had one of the best days with Theo's tuk tuk tour in Kandy. The guide (Saman) was amazing!! Great English! Seen all the highlights and did all he could to give us and the children (8 and 12 years old) the best time...",
    truncated: true,
    visited: "July 2026",
    traveled: "with family",
    written: "July 23, 2026",
  },
  {
    author: "Jonathan M",
    initials: "JM",
    tone: "#1b4d3e",
    contributions: "5 contributions",
    body: "Theo was very friendly and explained a lot about Kandy to us. We were meant to do the Pekoe trail on day 1 but due to rains we couldn't do it. Theo changed his plans and took us around Kandy and showed us the various sights. He had lots of suggestions an...",
    truncated: true,
    visited: "November 2026",
    traveled: "as a couple",
    written: "November 13, 2026",
  },
  {
    author: "Mycroft P",
    initials: "MP",
    tone: "#8a5a19",
    contributions: "16 contributions",
    body: "We had so much fun in this tuk tuk and the Driver is excellent. Speaks great. English is really good fun and knew all the shortcuts and Quick routes to get us where we wanted to go. Our hotel is right up at the top of the steepest hill in Kandy and he managed to get us up...",
    truncated: true,
    visited: "January 2026",
    traveled: "as a couple",
    written: "January 28, 2026",
  },
  {
    author: "irma b",
    initials: "IB",
    tone: "#3a6a50",
    contributions: "1 contribution",
    body: "Very professional driver, always on time and 15 years experience as a guide / TukTuk driver, which means a lot since the traffic is crazy. We were guided to several things that aren't in tourist books. So best recommendation of Theo. 🐓⚓ DK.",
    visited: "February 2026",
    traveled: "as a couple",
    written: "February 22, 2026",
  },
  {
    author: "Alissa H",
    initials: "AH",
    tone: "#6e4e2e",
    contributions: "1 contribution",
    body: "Theo is such a warm hearted and attentive Guide! He listened to all of our wishes since we wanted to see local things and not only the typical places. If we come back to Kandy we will do another tour with him everytime! We Hope to see you again Theo. Tha...",
    truncated: true,
    visited: "March 2026",
    traveled: "as a couple",
    written: "March 3, 2026",
  },
  {
    author: "Lee W",
    initials: "LW",
    tone: "#2b5948",
    contributions: "2 contributions",
    body: "Theo was a great Tuk Tuk guide around Kandy and surrounding areas. He was very attentive and took us to some great sites in and around Kandy that we would have never known about without his help. Would highly recommend his service to anyone. He...",
    truncated: true,
    visited: "January 2026",
    traveled: "as a couple",
    written: "January 25, 2026",
  },
  {
    author: "Stefano M",
    initials: "SM",
    tone: "#143a2e",
    contributions: "2 contributions",
    body: "Best Tour Guide in Sri Lanka 🇱🇰 Highly recommended, a definite must on your list of things to do. Theo is passionate about his work and is an excellent host in his country. Look him up for an amazing day in Kandy ❤️",
    visited: "February 2026",
    traveled: "with family",
    written: "February 12, 2026",
  },
];

function Bubbles({ size = 14 }: { size?: number }) {
  return (
    <span className="ta-bubbles" role="img" aria-label="5 of 5 bubbles on Tripadvisor">
      {[0, 1, 2, 3, 4].map((n) => (
        <i key={n} style={{ width: size, height: size }} />
      ))}
    </span>
  );
}

function ReviewCard({ review, featured = false }: { review: Review; featured?: boolean }) {
  return (
    <article className={featured ? "ta-card ta-featured" : "ta-card"}>
      <div className="ta-card-head">
        <div className="ta-author">
          <span
            className="ta-avatar"
            style={{ backgroundColor: review.tone }}
            aria-hidden="true"
          >
            {review.initials}
          </span>
          <div>
            <strong>{review.author}</strong>
            <span>{review.contributions}</span>
          </div>
        </div>
        <a
          href={site.tripadvisorUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="ta-stamp"
          aria-label={`Read ${review.author}'s review on Tripadvisor`}
          title="Verified on Tripadvisor"
        >
          <TripadvisorBadge size={26} />
        </a>
      </div>

      <div className="ta-rating-row">
        <Bubbles size={featured ? 16 : 14} />
        {featured && <span className="ta-tag">Featured traveller review</span>}
      </div>

      <p className="ta-quote">{review.body}</p>

      <div className="ta-card-foot">
        <div className="ta-links">
          {review.truncated && (
            <a
              href={site.tripadvisorUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ta-more"
            >
              Read more <Icon name="external" size={13} />
            </a>
          )}
          <a
            href={site.tripadvisorUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ta-of"
          >
            Review of: Theo Tuk Tuk Tours
          </a>
        </div>
        <div className="ta-meta">
          <span>
            Visited <b>{review.visited}</b>
          </span>
          <span>
            Traveled <b>{review.traveled}</b>
          </span>
          <span className="ta-written">Written {review.written}</span>
        </div>
      </div>
    </article>
  );
}

export function TripadvisorReviews() {
  const [lead, ...rest] = reviews;
  return (
    <section className="ta-section" id="reviews" aria-labelledby="ta-heading">
      <div className="ta-hero-band">
        <div className="wrap">
          <div className="ta-top">
            <div>
              <div className="ta-eyeline">
                <Tripadvisor size={30} />
              </div>
              <h2 id="ta-heading">
                Tripadvisor <em>Reviews</em>
              </h2>
              <p className="ta-lead">
                See what travellers are saying after exploring Kandy’s temples, viewpoints and tea hills with Theo.
              </p>
            </div>
            <div className="ta-cta">
              <a
                href={site.tripadvisorUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn ta-btn-all"
              >
                All reviews (107) <Icon name="external" size={16} />
              </a>
              <a
                href={site.tripadvisorWriteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn ta-btn-write"
              >
                Write a review <Icon name="external" size={16} />
              </a>
            </div>
          </div>

          <div className="ta-summary" aria-label="Tripadvisor rating summary: 5.0 out of 5 based on 107 reviews">
            <div className="ta-score-box">
              <div className="ta-score-num">5.0</div>
              <div className="ta-score-label">Excellent</div>
              <div className="ta-score-bubbles">
                <Bubbles size={15} />
                <span>(107)</span>
              </div>
            </div>
            <ul className="ta-bars">
              {breakdown.map((row) => (
                <li key={row.label}>
                  <span className="ta-bar-label">{row.label}</span>
                  <span className="ta-bar-track" aria-hidden="true">
                    <i style={{ width: `${row.pct}%` }} />
                  </span>
                  <span className="ta-bar-count">{row.count}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="ta-cards-band">
        <div className="wrap">
          <ReviewCard review={lead} featured />
          <div className="ta-grid">
            {rest.map((review) => (
              <ReviewCard key={review.author} review={review} />
            ))}
          </div>
          <div className="ta-footnote">
            <p>
              These reviews are the subjective opinion of Tripadvisor members and not of Tripadvisor LLC. Tripadvisor performs checks on reviews.
            </p>
            <a
              href={site.tripadvisorUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="line-link"
            >
              Read all 107 reviews on Tripadvisor <Icon name="external" size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
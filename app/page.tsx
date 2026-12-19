import Link from "next/link";
import { offers, site } from "@/lib/site";
import { Hero } from "./components/hero";
import { Icon, Tripadvisor } from "./components/icons";
import { Sunrise } from "./components/illustrations";
import { Gallery } from "./components/gallery";
import { Enquiry } from "./components/enquiry";
import { TripadvisorReviews } from "./components/tripadvisor-reviews";
import {
  Compare,
  Destinations,
  FAQ,
  Guide,
  Invitation,
  TourCards,
  Trust,
  WhatsApp,
} from "./components/travel";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <Hero
        review={
          <a
            className="review-link"
            href={site.tripadvisorUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Read 107 traveller reviews on Tripadvisor (5.0 rating)"
          >
            <Tripadvisor size={28} />
            <span>
              5.0 · 107 reviews <Icon name="external" size={15} />
            </span>
          </a>
        }
      >
        <div className="eyeline">
          <Sunrise />
          Kandy, Sri Lanka
        </div>
        <h1>
          Discover Kandy
          <em>by tuk-tuk.</em>
        </h1>
        <p>
          From lakeside temples to misty tea hills, explore at your own pace with Theo, your local guide.
        </p>
        <div className="actions">
          <a className="btn light" href="#tours">
            Explore tours <Icon name="arrow" size={20} />
          </a>
          <WhatsApp outline />
        </div>
      </Hero>
      <Trust />
      <section className="wrap section" id="tours">
        <div className="section-heading">
          <div><div className="eyeline">Tuk-tuk tours</div><h2>City streets or <em>tea hills?</em></h2></div>
          <Link href="/services" className="line-link">
            View all tours <Icon name="arrow" />
          </Link>
        </div>
        <TourCards tours={[offers[0], offers[2]]} />
        <Compare />
      </section>
      <Destinations />
      <Guide />
      <TripadvisorReviews />
      <Gallery />
      <Enquiry />
      <FAQ />
      <Invitation />
    </>
  );
}
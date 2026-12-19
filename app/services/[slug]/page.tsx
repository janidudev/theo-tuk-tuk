import { Photo } from "../../components/photo";
import { Enquiry } from "../../components/enquiry";
import Link from "next/link";
import { notFound } from "next/navigation";
import { offers } from "@/lib/site";
import { slugs } from "@/lib/catalog";
import { service } from "@/lib/store";
import { itineraries } from "@/lib/home-data";
import { PageHero, TourCards } from "../../components/travel";
import { Icon } from "../../components/icons";

export const revalidate = 900;
export const dynamicParams = false;
export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = offers.find((c) => c.slug === slug);
  return {
    title: item?.title + " · " + item?.category,
    description: item?.description,
    alternates: { canonical: "/services/" + slug },
  };
}
export default async function Detail({ params }: Props) {
  const { slug } = await params;
  const row = await service(slug);
  const tour = offers.find((t) => t.slug === slug);
  if (!row || !tour) notFound();
  const { stops, photos } = itineraries[tour.slug];
  const custom = tour.slug === "custom-tuk-tuk-tour";
  const sample = tour.slug === "tea-and-countryside-tour";
  return (
    <>
      <PageHero
        title={row.title}
        label={sample ? "Sample route · " + row.category : row.category}
        image={tour.image}
        alt={tour.imageAlt}
        position={tour.objectPosition}
      >
        <p className="banner-facts">
          <Icon name="clock" /> Duration · {tour.duration}{" "}
          <span>{tour.pricing}</span>
        </p>
        <a href="#booking" className="btn light">
          Enquire about this tour <Icon name="arrow" size={18} />
        </a>
      </PageHero>
      <section className="wrap section split detail">
        <div>
          <h2>Tour overview</h2>
          <p>{row.description}</p>
          <dl>
            <dt>Highlights</dt>
            <dd>{tour.destinations}</dd>
            <dt>Pickup</dt>
            <dd>{tour.pickup} in Kandy</dd>
            <dt>Group size</dt>
            <dd>{tour.capacity} about space for passengers and luggage.</dd>
            <dt>What’s included</dt>
            <dd>
              Discuss the tuk-tuk ride, route and pickup with Theo when you
              request a quote.
            </dd>
            <dt>Extra costs</dt>
            <dd>
              Check which entrance tickets or additional pickup charges are
              separate from your fare.
            </dd>
          </dl>
        </div>
        <div>
          <h2>{custom ? "One possible route" : "Suggested itinerary"}</h2>
          <p>
            {custom
              ? "Swap any of these stops for your own favourites."
              : "Confirm the stops and their order with Theo before your ride."}
          </p>
          <ol className="itinerary">
            {stops.map((stop) => (
              <li key={stop.title}>
                <h3>{stop.title}</h3>
                <p>{stop.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <div className="wrap pair">
        {photos.map((photo) => (
          <figure key={photo.slug}>
            <div className="photo">
              <Photo
                src={"/images/kandy/" + photo.image}
                alt={photo.alt}
                sizes="(max-width: 640px) 92vw, 46vw"
              />
            </div>
            <figcaption>{photo.title}</figcaption>
          </figure>
        ))}
      </div>
      <Enquiry tour={tour} />
      <section className="wrap section">
        <div className="section-heading">
          <h2>More tours</h2>
          <Link href="/services" className="line-link">
            All tours <Icon name="arrow" />
          </Link>
        </div>
        <TourCards tours={offers.filter((t) => t.slug !== slug).slice(0, 2)} />
      </section>
    </>
  );
}

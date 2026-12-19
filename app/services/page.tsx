import {
  Compare,
  FAQ,
  Invitation,
  PageHero,
  TourCards,
} from "../components/travel";
export const metadata = {
  title: "All Tuk Tuk Tours in Kandy",
  description:
    "Compare Kandy city, nature, tea country and custom tuk-tuk itineraries, then ask Theo for a group price and pickup time.",
  alternates: { canonical: "/services" },
};
export default function Services() {
  return (
    <>
      <PageHero
        image="/images/kandy/tea-estate.webp"
        alt="Morning light on a Kandy tea estate"
        label="Kandy, Sri Lanka"
        title="All Tours"
      >
        <p>
          Start with the places you’d love to see. Theo will help you choose the
          stops and timing for your day.
        </p>
      </PageHero>
      <section className="wrap section">
        <h2 className="sr">Kandy tour itineraries</h2>
        <TourCards />
        <Compare />
      </section>
      <div className="sand">
        <FAQ />
      </div>
      <Invitation />
    </>
  );
}

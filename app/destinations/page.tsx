import { Destinations, Invitation, PageHero } from "../components/travel";
import { Gallery } from "../components/gallery";
export const metadata = {
  title: "Destinations around Kandy",
  description:
    "Find a Kandy tuk-tuk route to the Temple of the Tooth, Kandy Lake, Peradeniya, Hanthana and the city’s viewpoints.",
  alternates: { canonical: "/destinations" },
};
export default function Places() {
  return (
    <>
      <PageHero
        image="/images/kandy/lake-dusk.webp"
        position="center 61%"
        alt="The sun setting across Kandy Lake"
        label="Sri Lanka’s hill country"
        title="Destinations"
      >
        <p>
          From the white walls around the lake to the tea fields above town,
          follow a favourite stop to the tour that takes you there.
        </p>
      </PageHero>
      <Destinations all />
      <Gallery />
      <Invitation />
    </>
  );
}

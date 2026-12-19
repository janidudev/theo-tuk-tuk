import { Guide, Invitation, PageHero, Reviews } from "../components/travel";
import { Icon } from "../components/icons";
export const metadata = {
  title: "About Theo, your local guide",
  description:
    "Meet Theo, an independent tuk-tuk driver and local guide in Kandy, and learn how to arrange a ride directly with him.",
  alternates: { canonical: "/about" },
};
export default function About() {
  return (
    <>
      <PageHero
        image="/images/kandy/tuk-tuk-dusk.webp"
        position="center 64%"
        alt="A Sri Lankan tuk-tuk silhouetted against a golden sky"
        label="About us"
        title="A local view of Kandy"
      />
      <Guide full />
      <section className="sand">
        <div className="wrap section">
          <h2>Why travel with Theo?</h2>
          <div className="benefits">
            <div>
              <Icon name="guide" size={32} />
              <h3>Local knowledge</h3>
              <p>
                Let Theo help connect the old streets by the temple with a quiet
                viewpoint or a walk in the gardens.
              </p>
            </div>
            <div>
              <Icon name="route" size={32} />
              <h3>Your own pace</h3>
              <p>
                Tell Theo which stops matter most and when you need to be back.
                You can ask for extra time or a different drop-off.
              </p>
            </div>
            <div>
              <Icon name="chat" size={32} />
              <h3>A direct conversation</h3>
              <p>
                Ask the person who’ll take you around about your pickup, the
                fare for your group and any separate tickets.
              </p>
            </div>
          </div>
        </div>
      </section>
      <Reviews />
      <Invitation />
    </>
  );
}

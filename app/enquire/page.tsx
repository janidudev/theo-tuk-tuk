import { Suspense } from "react";
import Link from "next/link";
import Form from "./form";
import { site } from "@/lib/site";
import { PageHero, WhatsApp } from "../components/travel";

export const metadata = {
  title: "Contact Theo about a tour",
  description:
    "Ask Theo about a Kandy tuk-tuk tour, pickup arrangements and a price for your group by WhatsApp or the contact form.",
  alternates: { canonical: "/enquire" },
};

export default function Page() {
  return (
    <>
      <PageHero
        image="/images/kandy/hanthana-kandy.jpg"
        position="center 46%"
        alt="Looking along the green ridge of the Hanthana range"
        label="Kandy, Sri Lanka"
        title="Contact Theo"
      />
      <section className="wrap section split contact">
        <div>
          <h2>Let’s talk about your trip</h2>
          <p>
            Tell Theo which places interest you, when you’ll be in Kandy and
            who’s travelling with you.
          </p>
          <WhatsApp />
          <p>{site.whatsappDisplay}</p>
          <h3>Meeting in Kandy</h3>
          <p>
            Ask about pickup from your hotel or a central meeting point. If you
            haven’t booked a room yet, an area is enough.
          </p>
          <Link href="/#booking" className="line-link">
            Prepare a WhatsApp enquiry →
          </Link>
        </div>
        <div className="form-card">
          <h2>Send an enquiry</h2>
          <Suspense fallback={<p>Loading form…</p>}>
            <Form />
          </Suspense>
        </div>
      </section>
      <section className="sand" id="privacy">
        <div className="wrap privacy">
          <h2>Enquiry privacy</h2>
          <p>
            This contact form saves your selected tour, email address and
            message so Theo can respond. The WhatsApp option prepares a draft on
            your device and opens a third-party service. You decide whether to
            send it. Please leave out payment or passport details.
          </p>
        </div>
      </section>
    </>
  );
}

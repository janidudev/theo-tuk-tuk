import Link from "next/link";
import { offers, site } from "@/lib/site";
import { type Tour } from "@/lib/home-data";
import { BookingForm } from "./booking-form";
import { Lotus, Icon } from "./icons";
export function Enquiry({ tour }: { tour?: Tour }) {
  return (
    <section className="enquiry" id="booking">
      <div className="wrap section split">
        <div>
          <div className="eyeline">
            <Lotus />
            Tour enquiry
          </div>
          <h2>{tour ? <>Ask about <em>this tour</em></> : <>Plan a day <em>in Kandy</em></>}</h2>
          <p>
            Share your date, group size and pickup area. You’ll review the
            details before sending a message to Theo on WhatsApp.
          </p>
          <p>
            Theo will confirm availability, pickup and the total fare with you
            directly.
          </p>
          <Link
            className="line-link"
            href={tour ? "/enquire?service=" + tour.slug : "/enquire"}
          >
            Prefer the contact form? <Icon name="arrow" size={18} />
          </Link>
        </div>
        <BookingForm
          key={tour?.slug}
          tourTitles={offers.map((o) => o.title)}
          initialTour={tour?.title}
          whatsappNumber={site.whatsappNumber}
          whatsappDisplay={site.whatsappDisplay}
        />
      </div>
    </section>
  );
}

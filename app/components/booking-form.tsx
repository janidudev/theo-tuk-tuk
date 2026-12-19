"use client";

import { useState, useRef, useEffect } from "react";
import { Icon } from "./icons";
import { ThemedDatePicker, ThemedSelect } from "./form-controls";

type Props = {
  tourTitles: readonly string[];
  initialTour?: string;
  whatsappNumber: string;
  whatsappDisplay: string;
};

type PickupErrors = {
  hotel?: string;
  address?: string;
};

const steps = ["Tour", "Schedule", "Pickup", "Review"];
const times = [
  "Morning (Flexible)",
  "08:00 AM",
  "09:00 AM",
  "10:00 AM",
  "Afternoon (Flexible)",
];
const pickups = [
  "Hotel / Accommodation",
  "Alternative Meeting Location",
  "Kandy Railway Station",
];

function today() {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Colombo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export function BookingForm({
  tourTitles,
  initialTour,
  whatsappNumber,
  whatsappDisplay,
}: Props) {
  const [step, setStep] = useState(0);
  const [tour, setTour] = useState(initialTour ?? tourTitles[0]);
  const [passengers, setPassengers] = useState("2");
  const [fullName, setFullName] = useState("");
  const [date, setDate] = useState("");
  const [pickupTime, setPickupTime] = useState(times[0]);
  const [pickupType, setPickupType] = useState(pickups[0]);
  const [hotel, setHotel] = useState("");
  const [address, setAddress] = useState("");
  const [alternative, setAlternative] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [notes, setNotes] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const [error, setError] = useState("");
  const [pickupErrors, setPickupErrors] = useState<PickupErrors>({});
  const heading = useRef<HTMLHeadingElement>(null);
  const card = useRef<HTMLFormElement>(null);
  const hotelInput = useRef<HTMLInputElement>(null);
  const addressInput = useRef<HTMLInputElement>(null);
  const previousStep = useRef(0);

  useEffect(() => {
    if (previousStep.current !== step) {
      previousStep.current = step;
      heading.current?.focus({ preventScroll: true });
      card.current?.scrollIntoView({ block: "nearest" });
    }
  }, [step]);

  const group =
    passengers + (passengers === "1" ? " passenger" : " passengers");
  const findMapsUrl = hotel.trim()
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${hotel.trim()}, Kandy, Sri Lanka`)}`
    : "https://www.google.com/maps/search/?api=1&query=Kandy+Sri+Lanka";

  const draft = [
    `Hi Theo, I'm ${fullName.trim()} and I'd like to enquire about the ${tour} in Kandy.`,
    `Preferred date: ${date}`,
    `Pickup time: ${pickupTime}`,
    `Passengers: ${group}`,
    `Pickup type: ${pickupType}`,
    hotel.trim() && `Hotel / Pickup location: ${hotel.trim()}`,
    address.trim() && `Address / Google Maps link: ${address.trim()}`,
    alternative.trim() && `Alternative meeting point: ${alternative.trim()}`,
    dropoff.trim() && `Drop-off location: ${dropoff.trim()}`,
    notes.trim() && `Additional requests: ${notes.trim()}`,
    "Could you please confirm availability, pickup arrangements and final pricing?",
  ]
    .filter(Boolean)
    .join("\n");

  function go(next: number) {
    setCopyStatus("");
    setError("");
    setPickupErrors({});
    setStep(next);
  }

  function advance() {
    if (
      step === 0 &&
      (!/^[1-9]\d*$/.test(passengers) ||
        !Number.isSafeInteger(Number(passengers)))
    ) {
      setError(
        "Enter the number of travellers as a whole number of 1 or more.",
      );
      return;
    }
    if (step === 1) {
      if (!fullName.trim()) {
        setError("Enter your name so Theo knows who to meet.");
        return;
      }
      if (!date || date < today()) {
        setError("Choose today or a future date in Sri Lanka.");
        return;
      }
    }
    if (step === 2) {
      const nextErrors: PickupErrors = {};
      if (!hotel.trim()) {
        nextErrors.hotel = "Please enter your hotel or pickup location.";
      }
      if (!address.trim()) {
        nextErrors.address =
          "Please enter an address or paste a Google Maps link.";
      }
      if (nextErrors.hotel || nextErrors.address) {
        setPickupErrors(nextErrors);
        setError("Please complete the required pickup details above.");
        if (nextErrors.hotel) hotelInput.current?.focus();
        else addressInput.current?.focus();
        return;
      }
    }
    if (step < 3) go(step + 1);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(draft);
      setCopyStatus("Enquiry copied. Paste it into your message to Theo.");
    } catch {
      setCopyStatus(
        "Select the message above and copy it to send to " +
          whatsappDisplay +
          ".",
      );
    }
  }

  return (
    <form
      className="form-card wizard"
      ref={card}
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        advance();
      }}
      onChange={() => setError("")}
    >
      <ol className="steps">
        {steps.map((label, i) => (
          <li key={label}>
            <button
              type="button"
              aria-current={step === i ? "step" : undefined}
              disabled={i >= step}
              onClick={() => go(i)}
            >
              {label}
            </button>
          </li>
        ))}
      </ol>
      <h3 ref={heading} tabIndex={-1}>
        {
          [
            "Choose your tour",
            "When would you like to go?",
            "Where should Theo meet you?",
            "Review your enquiry",
          ][step]
        }
      </h3>
      {step === 0 && (
        <>
          <fieldset>
            <legend>Tour</legend>
            <div className="options">
              {tourTitles.map((name) => (
                <label key={name}>
                  <input
                    type="radio"
                    name="tour"
                    checked={tour === name}
                    onChange={() => setTour(name)}
                  />
                  {name}
                  {name === "Tea & Countryside Tour" ? " (sample)" : ""}
                </label>
              ))}
            </div>
          </fieldset>
          <label>
            Number of travellers
            <input
              type="number"
              inputMode="numeric"
              min="1"
              step="1"
              value={passengers}
              onChange={(e) => setPassengers(e.target.value)}
              required
            />
          </label>
        </>
      )}
      {step === 1 && (
        <>
          <label>
            Full name
            <input
              autoComplete="name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              maxLength={100}
            />
          </label>
          <ThemedDatePicker
            label="Preferred date"
            min={today()}
            value={date}
            onChange={(v) => {
              setDate(v);
              setError("");
            }}
          />
          <ThemedSelect
            label="Pickup time"
            options={times}
            value={pickupTime}
            onChange={(v) => {
              setPickupTime(v);
              setError("");
            }}
          />
        </>
      )}
      {step === 2 && (
        <>
          <ThemedSelect
            label="Pickup type"
            options={pickups}
            value={pickupType}
            onChange={(v) => {
              setPickupType(v);
              setError("");
            }}
          />
          <div className="fc-field">
            <label htmlFor="pickup-hotel-input" className="fc-label">
              Hotel or pickup location{" "}
              <span className="field-required" aria-hidden="true">
                *
              </span>
            </label>
            <input
              ref={hotelInput}
              id="pickup-hotel-input"
              className={pickupErrors.hotel ? "input-invalid" : undefined}
              value={hotel}
              placeholder="e.g. Queen’s Hotel, Earl’s Regency, Kandy Railway Station"
              aria-required="true"
              aria-invalid={Boolean(pickupErrors.hotel)}
              aria-describedby={pickupErrors.hotel ? "pickup-hotel-err" : undefined}
              onChange={(e) => {
                setHotel(e.target.value);
                if (pickupErrors.hotel) {
                  setPickupErrors((prev) => ({ ...prev, hotel: undefined }));
                }
                setError("");
              }}
              maxLength={160}
              required
            />
            {pickupErrors.hotel && (
              <p id="pickup-hotel-err" className="field-error" role="alert">
                {pickupErrors.hotel}
              </p>
            )}
          </div>
          <div className="fc-field">
            <label htmlFor="pickup-address-input" className="fc-label">
              Address or Google Maps link{" "}
              <span className="field-required" aria-hidden="true">
                *
              </span>
            </label>
            <input
              ref={addressInput}
              id="pickup-address-input"
              className={pickupErrors.address ? "input-invalid" : undefined}
              value={address}
              placeholder="Enter street address or paste any Google Maps share link"
              aria-required="true"
              aria-invalid={Boolean(pickupErrors.address)}
              aria-describedby={
                pickupErrors.address ? "pickup-address-err" : "pickup-maps-hint"
              }
              onChange={(e) => {
                setAddress(e.target.value);
                if (pickupErrors.address) {
                  setPickupErrors((prev) => ({ ...prev, address: undefined }));
                }
                setError("");
              }}
              maxLength={450}
              required
            />
            {pickupErrors.address && (
              <p id="pickup-address-err" className="field-error" role="alert">
                {pickupErrors.address}
              </p>
            )}
            <p id="pickup-maps-hint" className="maps-helper-row">
              <a
                href={findMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="maps-helper-link"
              >
                <Icon name="pin" size={14} />
                <span>Find on Google Maps</span>
                <Icon name="external" size={13} />
              </a>
              <span className="maps-helper-note">
                Shortened links like maps.app.goo.gl are supported.
              </span>
            </p>
          </div>
          <label>
            Alternative meeting point (optional)
            <input
              value={alternative}
              placeholder="e.g. Main gate, hotel lobby, landmark entrance"
              onChange={(e) => setAlternative(e.target.value)}
              maxLength={160}
            />
          </label>
          <label>
            Drop-off location (optional)
            <input
              value={dropoff}
              placeholder="e.g. Same hotel, Kandy Railway Station, or Maps link"
              onChange={(e) => setDropoff(e.target.value)}
              maxLength={300}
            />
          </label>
          <label>
            Additional requests (optional)
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              maxLength={500}
            />
          </label>
        </>
      )}
      {step === 3 && (
        <>
          <p className="fine">
            Use the steps above to edit your details. Review the draft and send
            it in WhatsApp when you’re ready.
          </p>
          <pre>{draft}</pre>
          <a
            className="btn primary"
            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(draft)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              if (date < today()) {
                e.preventDefault();
                go(1);
                setError("Please update your travel date.");
              }
            }}
          >
            <Icon name="whatsapp" />
            Enquire on WhatsApp
          </a>
          <div className="form-row">
            <button className="line-link" type="button" onClick={() => go(2)}>
              Back
            </button>
            <button type="button" className="line-link" onClick={copy}>
              Copy enquiry
            </button>
          </div>
          <div role="status">{copyStatus}</div>
        </>
      )}
      {error && (
        <p className="feedback" role="alert">
          {error}
        </p>
      )}
      {step < 3 && (
        <div className="form-row">
          {step > 0 && (
            <button
              type="button"
              className="line-link"
              onClick={() => go(step - 1)}
            >
              Back
            </button>
          )}
          <button key={step} type="submit" className="btn primary">
            {step === 2 ? "Review enquiry" : "Continue"}{" "}
            <Icon name="arrow" size={18} />
          </button>
        </div>
      )}
      <p className="fine">
        WhatsApp is a third-party service. Your tour is only booked once Theo
        confirms it.{" "}
        <a
          href={"https://wa.me/" + whatsappNumber}
          target="_blank"
          rel="noopener noreferrer"
        >
          {whatsappDisplay}
        </a>
      </p>
    </form>
  );
}
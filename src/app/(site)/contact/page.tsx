import { ContactForm } from "@/components/forms/contact-form";
import { PageIntro } from "@/components/layout/page-intro";
import { Accordion } from "@/components/ui/accordion";
import { buttonClass } from "@/components/ui/button";
import { IslandMap } from "@/components/ui/island-map";
import { site } from "@/config/site";
import { images } from "@/data/images";
import { arrival } from "@/data/location";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact and arrival",
  description:
    "Phone, email, opening hours and how to reach the resort on the Bukit Peninsula, with airport transfers, parking and step-free access.",
  path: "/contact",
  image: images.palmCoast,
});

export default function ContactPage() {
  const { contact, location } = site;
  return (
    <>
      <PageIntro title="Write, call or come by">
        <p>
          The front desk answers day and night. Reservations and everything that needs planning go to the team by day.
        </p>
      </PageIntro>

      <section
        aria-label="Contact details and form"
        className="shell grid gap-x-8 gap-y-14 pb-[clamp(4.5rem,9.5vw,9.5rem)] lg:grid-cols-12"
      >
        <div className="lg:col-span-4">
          <h2 className="sr-only">Contact details</h2>
          <address className="not-italic">
            <a href={contact.phoneHref} className="link-draw display-card inline-block py-1 lining-nums">
              {contact.phone}
            </a>
            <br />
            <a href={`mailto:${contact.email}`} className="link-draw display-card inline-block py-1 break-all">
              {contact.email}
            </a>
            <p className="mt-6">
              {contact.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
          </address>
          <a
            href={location.directionsUrl}
            target="_blank"
            rel="noreferrer"
            className="link-line mt-4 inline-block py-1.5 font-medium"
          >
            Get directions
            <span className="sr-only"> (opens Google Maps in a new tab)</span>
          </a>
          <dl className="mt-9 border-t border-line">
            {contact.hours.map((entry) => (
              <div key={entry.label} className="flex justify-between gap-6 border-b border-line py-3.5">
                <dt>{entry.label}</dt>
                <dd className="text-right font-medium">{entry.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm text-taupe-text">
            Hours are in {location.timezoneLabel}.
            {site.isDemo && " The phone number and email address are placeholders."}
          </p>
          {contact.whatsapp && (
            <a
              href={contact.whatsapp}
              target="_blank"
              rel="noreferrer"
              className={buttonClass({ variant: "outline", className: "mt-6" })}
            >
              Message us on WhatsApp
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
        <div className="bg-cream p-[clamp(1.25rem,4vw,3.5rem)] max-sm:-mx-5 max-sm:py-12 lg:col-span-7 lg:col-start-6">
          <h2 className="display-card mb-7">Send us a message</h2>
          <ContactForm />
        </div>
      </section>

      <section aria-labelledby="arrival-title" className="border-t border-line">
        <div className="shell section-y">
          <div className="grid gap-x-8 gap-y-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 id="arrival-title" className="display-section">
                Getting here
              </h2>
              <p className="mt-4 max-w-[38ch]">
                The Bukit hangs from the south of the island like a drop.
                {site.isDemo && " The resort is fictional, so its pin and the driving times are approximate."}
              </p>
            </div>
            <Accordion
              className="lg:col-span-7"
              defaultOpen={arrival[0]?.id}
              items={arrival.map((entry) => ({
                id: entry.id,
                title: entry.title,
                content: <p className="max-w-[58ch] pr-10">{entry.text}</p>,
              }))}
            />
          </div>
          <div className="mt-14 md:mt-20">
            <IslandMap />
          </div>
        </div>
      </section>
    </>
  );
}

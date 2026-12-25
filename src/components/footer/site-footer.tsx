import Link from "next/link";
import { footerNav } from "@/config/navigation";
import { site } from "@/config/site";
import { Emblem, Logo } from "@/components/brand/logo";

function LinkColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="display-small">{title}</h2>
      <ul className="mt-4">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="group inline-block py-1.5 text-ivory/85 hover:text-ivory">
              <span className="link-draw pb-0.5">{link.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function SiteFooter() {
  const { contact } = site;

  return (
    <footer className="on-dark bg-forest text-ivory">
      <div className="shell pt-16 pb-8 md:pt-24">
        <div className="grid gap-x-8 gap-y-14 md:grid-cols-12">
          <div className="md:col-span-12 lg:col-span-4">
            <Emblem className="w-20 text-sand" />
            <p className="mt-6 max-w-xs font-display text-[1.625rem] leading-snug font-medium">{site.summary}</p>
            <address className="mt-8 not-italic">
              {contact.address.map((line) => (
                <span key={line} className="block text-ivory/85">
                  {line}
                </span>
              ))}
              <a href={contact.phoneHref} className="group mt-4 block w-fit py-1.5">
                <span className="link-draw pb-0.5">{contact.phone}</span>
              </a>
              <a href={`mailto:${contact.email}`} className="group block w-fit py-1.5">
                <span className="link-draw pb-0.5">{contact.email}</span>
              </a>
            </address>
            <ul className="mt-6 flex flex-wrap gap-x-6">
              {site.social.map((profile) => (
                <li key={profile.label}>
                  <a href={profile.href} target="_blank" rel="noreferrer" className="group inline-block py-1.5">
                    <span className="link-draw pb-0.5">{profile.label}</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-x-8 gap-y-12 xs:grid-cols-2 md:col-span-12 md:grid-cols-3 lg:col-span-7 lg:col-start-6">
            <LinkColumn title="The resort" links={footerNav.resort} />
            <LinkColumn title="Stay" links={footerNav.stay} />
            <LinkColumn title="Experiences" links={footerNav.experiences} />
          </div>
        </div>

        <div className="mt-20 md:mt-28">
          <Link href="/" className="block" aria-label={`${site.name}, back to the homepage`}>
            <Logo tone="light" className="h-auto w-full" />
          </Link>
        </div>

        {/* The right end stays free for the back-to-top button. */}
        <div className="mt-10 border-t border-line-light pt-6 pr-16 text-sm">
          <div className="max-w-2xl text-ivory/85">
            <p>
              &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
            </p>
            {site.isDemo && (
              <p className="mt-1">
                {site.shortName} is a fictional resort, created as a website template. Rooms, prices, people and reviews
                are illustrative. Photographs from Unsplash and Pexels.
              </p>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}

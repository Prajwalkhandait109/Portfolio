import { ContactActions } from "@/components/contact-actions";
import { ArrowUpRight } from "@/components/icons";
import { profile } from "@/content/profile";

const ADDRESS_ID = "contact-email";

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="shell pt-16 pb-20 lg:pt-24 lg:pb-28">
      <div className="border-t border-ink pt-6">
        <p className="caption">Contact</p>
        <h2
          id="contact-heading"
          className="mt-6 max-w-[18ch] text-[clamp(2.25rem,7vw,4rem)] leading-[1.02] font-semibold tracking-[-0.035em]"
        >
          {profile.contactHeading}
        </h2>

        <div className="mt-10 grid gap-x-8 gap-y-10 lg:mt-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="caption">Email</p>
            {/* Plain text on purpose: it stays selectable even when copying fails. */}
            <p
              id={ADDRESS_ID}
              className="mt-2 text-[clamp(1.25rem,5.6vw,1.75rem)] leading-tight font-medium tracking-[-0.02em] break-all select-all"
            >
              {profile.email}
            </p>
            <div className="mt-6">
              <ContactActions email={profile.email} addressId={ADDRESS_ID} />
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 lg:w-full lg:max-w-[23rem] lg:justify-self-end xl:col-span-4 xl:col-start-9">
            <p className="caption">Elsewhere</p>
            <ul className="mt-1">
              {[profile.links.linkedin, profile.links.github].map((link) => (
                <li key={link.href} className="border-b border-rule">
                  <a href={link.href} rel="me noopener" className="arrow-link w-full justify-between py-1 text-md">
                    <span>{link.label}</span>
                    <ArrowUpRight />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

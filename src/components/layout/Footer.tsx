import type { FormEvent } from 'react'
import { LuClock, LuMail, LuMapPin, LuPhone } from 'react-icons/lu'
import { Link } from 'react-router'
import { Button, Container, Input } from '@/components/ui'
import { content } from '@/config/content'
import { footerNav } from '@/config/navigation'
import { site } from '@/config/site'
import { openCookieSettings } from '@/utils/cookieConsent'
import { SocialLinks } from './SocialLinks'

const headingClasses = 'mb-4 font-heading text-lg font-semibold text-inverse-foreground'

export const Footer = () => {
  // TODO(api): Send the email to the newsletter service and show success/error feedback.
  const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
  }

  const { contact } = site

  return (
    <footer className="bg-inverse text-inverse-muted">
      <Container className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <section aria-labelledby="footer-newsletter">
          <h2 id="footer-newsletter" className={headingClasses}>
            {content.footer.newsletterTitle}
          </h2>
          <p className="mb-4 text-sm">{content.footer.newsletterText}</p>
          <form onSubmit={handleSubscribe} className="flex flex-col gap-2 [&_label]:text-inverse-foreground">
            <Input
              type="email"
              name="email"
              required
              autoComplete="email"
              label={content.footer.newsletterLabel}
              hideLabel
              placeholder={content.footer.newsletterPlaceholder}
            />
            <Button type="submit" variant="accent">
              {content.footer.subscribe}
            </Button>
          </form>
        </section>

        <section aria-labelledby="footer-location">
          <h2 id="footer-location" className={headingClasses}>
            {content.footer.locationTitle}
          </h2>
          <address className="flex flex-col gap-3 text-sm not-italic">
            <p className="flex gap-3">
              <LuMapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
              {contact.address}
            </p>
            {contact.phones.map((phone) => (
              <a key={phone} href={`tel:${phone.replace(/\s/g, '')}`} className="flex gap-3 hover:text-inverse-foreground">
                <LuPhone aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                {phone}
              </a>
            ))}
            {contact.emails.map((email) => (
              <a key={email} href={`mailto:${email}`} className="flex gap-3 break-all hover:text-inverse-foreground">
                <LuMail aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                {email}
              </a>
            ))}
          </address>
        </section>

        <section aria-labelledby="footer-hours">
          <h2 id="footer-hours" className={headingClasses}>
            {content.footer.hoursTitle}
          </h2>
          <dl className="flex flex-col gap-2 text-sm">
            {contact.openingHours.map(({ days, hours }) => (
              <div key={days} className="flex items-start gap-3">
                <LuClock aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                <dt className="flex-1">{days}</dt>
                <dd className="text-inverse-foreground">{hours}</dd>
              </div>
            ))}
          </dl>
        </section>

        <nav aria-labelledby="footer-links">
          <h2 id="footer-links" className={headingClasses}>
            {content.footer.linksTitle}
          </h2>
          <ul className="flex flex-col gap-2 text-sm">
            {footerNav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="hover:text-inverse-foreground">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>

      <div className="border-t border-inverse-foreground/10">
        <Container className="flex flex-col items-center justify-between gap-4 py-6 text-sm sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. {content.footer.rights}
          </p>
          <button type="button" onClick={openCookieSettings} className="min-h-10 underline hover:text-inverse-foreground">
            {content.footer.cookieSettings}
          </button>
          <SocialLinks links={site.socialLinks} size="sm" />
        </Container>
      </div>
    </footer>
  )
}

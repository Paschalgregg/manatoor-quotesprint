import { createFileRoute } from '@tanstack/react-router'
import { BookCall } from '@/components/book-call'
import { Faq } from '@/components/faq'
import { Guarantee } from '@/components/guarantee'
import { HeroScene } from '@/components/hero-scene'
import { HowItWorks } from '@/components/how-it-works'
import { StickyCall } from '@/components/sticky-call'

export const Route = createFileRoute('/')({
  component: Home,
})

function Logo({ alt }: { alt: string }) {
  return (
    <img
      src="/images/manatoor-logo.webp"
      alt={alt}
      width={192}
      height={136}
      className="logo"
    />
  )
}

function Home() {
  return (
    <>
      <header className="site-header wrap">
        <Logo alt="Manatoor" />
      </header>
      <main>
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <h1>
                Turn the quotes you’ve already sent into booked surveys in
                7&nbsp;days
              </h1>
              <p className="lead">
                For UK boiler and heating installers. We contact your past
                quotes and enquiries, find who’s still interested, and book them
                into your diary. If we don’t get you at least 4 booked surveys,
                we run another 14 days at no extra cost.
              </p>
              <BookCall />
              <p className="cta-note">No obligation. 20 minutes.</p>
            </div>
            <HeroScene />
          </div>
        </section>

        <section className="problem" aria-labelledby="problem-title">
          <div className="wrap split">
            <h2 id="problem-title" className="reveal">
              Your old quotes are your warmest leads
            </h2>
            <div>
              <p className="lead reveal">
                Most installers have a pile of quotes and enquiries that never
                booked. Nobody follows up properly because the team is on jobs.
                Those homeowners already asked about an installation. Many are
                still deciding.
              </p>
              <p className="insight">
                <span>
                  These aren’t strangers. They’ve already asked you for a price.
                </span>
              </p>
            </div>
          </div>
        </section>

        <HowItWorks />
        <Guarantee />

        <section className="pay" aria-labelledby="pay-title">
          <div className="wrap split">
            <h2 id="pay-title" className="reveal">
              What you pay
            </h2>
            <p className="pay-lines">
              <span className="pay-price">£300 setup.</span>{' '}
              <span className="pay-none">No agency fee.</span>{' '}
              <span className="pay-none">No management fee.</span>{' '}
              <span className="pay-after">
                After that, we only get paid per booked survey, at a fixed rate
                agreed on your call.
              </span>
            </p>
          </div>
        </section>

        <section className="fewer" aria-labelledby="fewer-title">
          <div className="wrap">
            <div className="fewer-panel reveal">
              <h2 id="fewer-title">Fewer than 100 recent quotes?</h2>
              <div>
                <p className="lead">
                  We have a separate plan to still get you customers. Book a
                  call and we’ll talk it through.
                </p>
                <BookCall />
              </div>
            </div>
          </div>
        </section>

        <section className="about" aria-labelledby="about-title">
          <div className="wrap about-grid">
            <div className="portrait">
              <img
                src="/images/founder-800.webp"
                srcSet="/images/founder-480.webp 480w, /images/founder-800.webp 800w"
                sizes="(min-width: 60rem) 27rem, 92vw"
                width={800}
                height={997}
                loading="lazy"
                decoding="async"
                alt="Paschal Gregory-Saibu, arms folded, in a checked shirt"
              />
            </div>
            <div className="about-copy">
              <h2 id="about-title" className="reveal">
                Why I do this
              </h2>
              <p className="about-intro reveal">
                I’m Paschal Gregory-Saibu, founder of Manatoor.
              </p>
              <p className="reveal">
                I started speaking with UK heating business owners to understand
                what was holding them back. The same thing kept coming up: many
                had been let down by marketing. They’d paid for ads that didn’t
                turn into jobs, or bought leads from platforms where the same
                enquiry was sold to other installers. The quality was poor, and
                it was hard to see the value for the money.
              </p>
              <p className="reveal">
                What I noticed was that most of the owners I spoke to already
                had people who’d asked them for a price and never booked. Some
                bought elsewhere. Some simply hadn’t decided. Between them,
                there could be thousands of pounds of jobs sitting untouched in
                an inbox.
              </p>
              <p className="reveal">
                So I built the Quote Revival Sprint. It’s low cost, and it
                starts with people who already know your business.
              </p>
            </div>
          </div>
        </section>

        <Faq />

        <section className="final" aria-labelledby="final-title">
          <svg
            className="final-line"
            viewBox="0 0 600 400"
            fill="none"
            aria-hidden="true"
          >
            <path
              pathLength={1}
              d="M20 420C20 230 60 60 140 60S250 250 310 250 400 60 470 60 580 230 580 420"
            />
          </svg>
          <div className="wrap">
            <h2 id="final-title">
              Your old quotes are already warm. Let’s book them.
            </h2>
            <BookCall />
            <p className="cta-note">No obligation.</p>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="wrap">
          <Logo alt="" />
          <span>Manatoor</span>
        </div>
      </footer>
      <StickyCall />
    </>
  )
}

import Link from 'next/link';

const ACCENT = 'text-copper-400';

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs tracking-wide text-white/80">
      {children}
    </span>
  );
}

function SectionHeading({
  kicker,
  title,
  desc,
}: {
  kicker: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="mb-10">
      <p className="text-xs font-medium tracking-[0.22em] uppercase text-white/60">
        {kicker}
      </p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/70">
        {desc}
      </p>
    </div>
  );
}

function Icon({ d }: { d: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-6 w-6"
      aria-hidden="true"
    >
      <path
        d={d}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function HomePage() {
  return (
    <div>
      {/* Top bar */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-ink-950/70 backdrop-blur">
        <div className="container-max flex h-16 items-center justify-between">
          <Link href="#top" className="group inline-flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/5">
              <span className="text-sm font-semibold tracking-tight text-white">C</span>
            </div>
            <div className="leading-tight">
              <p className="text-sm font-semibold tracking-tight text-white">
                CNECTR SERVICES
              </p>
              <p className="text-[11px] tracking-wide text-white/60">
                Orange County • Los Angeles
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 text-sm text-white/70 md:flex">
            <a className="hover:text-white" href="#services">
              Services
            </a>
            <a className="hover:text-white" href="#why">
              Why CNECTR
            </a>
            <a className="hover:text-white" href="#process">
              Process
            </a>
            <a className="hover:text-white" href="#area">
              Service Area
            </a>
            <a className="hover:text-white" href="#contact">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-xl bg-copper-500 px-4 py-2 text-sm font-semibold text-ink-950 shadow-glow transition hover:bg-copper-400"
            >
              Request a Quote
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main id="top">
        <section className="section">
          <div className="container-max">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap gap-2">
                  <Badge>Concierge Handyman</Badge>
                  <Badge>Renovation Management</Badge>
                  <Badge>High-End Homes</Badge>
                </div>
                <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                  Elevated home services for{' '}
                  <span className={ACCENT}>discerning homeowners</span>.
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70">
                  CNECTR SERVICES delivers premium repairs, maintenance, and full-scale
                  renovations with the kind of communication, cleanliness, and finish
                  quality you expect in top-tier neighborhoods.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center rounded-xl bg-copper-500 px-5 py-3 text-sm font-semibold text-ink-950 shadow-glow transition hover:bg-copper-400"
                  >
                    Get a Same-Day Callback
                  </a>
                  <a
                    href="#services"
                    className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white/90 transition hover:bg-white/10"
                  >
                    Explore Services
                  </a>
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                  {[{k:'Response',v:'Fast scheduling + clear next steps'},{k:'Craft',v:'Detail-forward, clean execution'},{k:'Confidence',v:'Licensed/insured + vetted crews'}].map(
                    (item) => (
                      <div
                        key={item.k}
                        className="rounded-2xl border border-white/10 bg-white/5 p-4"
                      >
                        <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/60">
                          {item.k}
                        </p>
                        <p className="mt-2 text-sm text-white/80">{item.v}</p>
                      </div>
                    )
                  )}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="card p-6 shadow-2xl">
                  <p className="text-xs font-medium uppercase tracking-[0.22em] text-white/60">
                    Trusted, discreet, and prepared
                  </p>
                  <h3 className="mt-3 text-xl font-semibold text-white">
                    The contractor your architect recommends.
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">
                    From high-touch handyman work to large renovations, we coordinate
                    materials, schedules, and crews—so you get a finished result that
                    looks intentional.
                  </p>

                  <div className="mt-6 grid gap-3">
                    {[{t:'Concierge Handyman',d:'Repairs, installs, and upgrades ($200–$20K).'},
                      {t:'Full-Scale Renovations',d:'Kitchens, baths, additions, and whole-home projects ($200K–$1M+).'},
                      {t:'Emergency Service',d:'Priority response when something can’t wait.'}].map((x)=> (
                        <div key={x.t} className="flex gap-3 rounded-2xl border border-white/10 bg-ink-900/40 p-4">
                          <div className="mt-0.5 h-2.5 w-2.5 rounded-full bg-copper-500" />
                          <div>
                            <p className="text-sm font-semibold text-white">{x.t}</p>
                            <p className="mt-1 text-sm text-white/70">{x.d}</p>
                          </div>
                        </div>
                      ))}
                  </div>

                  <p className="mt-6 text-xs text-white/55">
                    Serving Orange County & Los Angeles • Huntington Beach based
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="section border-t border-white/10">
          <div className="container-max">
            <SectionHeading
              kicker="Services"
              title="Two tiers. One standard: exceptional."
              desc="Whether it’s a same-week fix or a multi-month renovation, our process is built for high-end homes—clean, quiet, and detail-driven."
            />

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="card p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-semibold text-white">
                      Concierge Handyman
                    </h3>
                    <p className="mt-2 text-white/70">
                      Maintenance, repairs, and small projects completed by our in-house
                      team.
                    </p>
                  </div>
                  <div className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/5 text-copper-400">
                    <Icon d="M12 3v18M3 12h18" />
                  </div>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {[
                    'Finish carpentry & trim',
                    'Drywall & paint touch-ups',
                    'Fixtures, fans & lighting',
                    'Doors, locks & hardware',
                    'Tile repairs & sealing',
                    'Smart home installs',
                  ].map((s) => (
                    <div
                      key={s}
                      className="rounded-2xl border border-white/10 bg-ink-900/40 px-4 py-3 text-sm text-white/80"
                    >
                      {s}
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm text-white/70">
                    Typical scope:{' '}
                    <span className="font-semibold text-white">$200 – $20K</span>
                  </p>
                  <a
                    href="#contact"
                    className="text-sm font-semibold text-copper-400 hover:text-copper-300"
                  >
                    Request handyman availability →
                  </a>
                </div>
              </div>

              <div className="card p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-semibold text-white">
                      Full-Scale Renovations
                    </h3>
                    <p className="mt-2 text-white/70">
                      Large projects coordinated end-to-end with vetted specialty crews.
                    </p>
                  </div>
                  <div className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/5 text-copper-400">
                    <Icon d="M4 10l8-6 8 6v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V10z" />
                  </div>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {[
                    'Kitchen remodels',
                    'Bathroom transformations',
                    'Additions & ADUs',
                    'Whole-home renovations',
                    'Outdoor living upgrades',
                    'Permitting coordination',
                  ].map((s) => (
                    <div
                      key={s}
                      className="rounded-2xl border border-white/10 bg-ink-900/40 px-4 py-3 text-sm text-white/80"
                    >
                      {s}
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm text-white/70">
                    Typical scope:{' '}
                    <span className="font-semibold text-white">$200K – $1M+</span>
                  </p>
                  <a
                    href="#contact"
                    className="text-sm font-semibold text-copper-400 hover:text-copper-300"
                  >
                    Discuss a renovation →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why */}
        <section id="why" className="section border-t border-white/10">
          <div className="container-max">
            <SectionHeading
              kicker="Why CNECTR"
              title="High standards. Low friction."
              desc="You should never have to chase a contractor for updates. We run projects like professionals—clear timelines, clean sites, and white-glove communication."
            />

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: 'Licensed & Insured',
                  desc: 'We protect your home, your time, and your peace of mind with proper coverage and compliance.',
                  icon: 'M12 2l7 4v6c0 5-3 9-7 10C8 21 5 17 5 12V6l7-4z',
                },
                {
                  title: 'Vetted Crews',
                  desc: 'Handyman work is handled in-house; specialty trades are curated for quality, not price.',
                  icon: 'M7 12l3 3 7-7',
                },
                {
                  title: 'Transparent Pricing',
                  desc: 'No mystery line items. You get clear scope, options, and an honest path to the best result.',
                  icon: 'M12 8v8m-4-4h8',
                },
                {
                  title: 'Dedicated PM',
                  desc: 'One point of contact from walkthrough to closeout—so decisions don’t get lost in the shuffle.',
                  icon: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 9a7 7 0 0 1 14 0',
                },
                {
                  title: 'Clean Job Sites',
                  desc: 'We treat your home like a premium space—floor protection, tidy staging, and respectful crews.',
                  icon: 'M4 20h16M6 16h12M8 12h8M10 8h4',
                },
                {
                  title: '24/7 Emergency Service',
                  desc: 'When a leak, electrical issue, or damage can’t wait, we prioritize triage and fast stabilization.',
                  icon: 'M12 2v7l3 3-3 3v7',
                },
              ].map((x) => (
                <div key={x.title} className="card p-6">
                  <div className="flex items-center gap-3 text-copper-400">
                    <div className="grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-white/5">
                      <Icon d={x.icon} />
                    </div>
                    <p className="text-base font-semibold text-white">{x.title}</p>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">
                    {x.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="process" className="section border-t border-white/10">
          <div className="container-max">
            <SectionHeading
              kicker="Process"
              title="A clean, predictable experience."
              desc="Most projects fail in the handoff. Ours don’t—because we make the next step obvious and the finish line real."
            />

            <div className="grid gap-6 lg:grid-cols-4">
              {[
                {
                  n: '01',
                  t: 'Request Quote',
                  d: 'Tell us what you need, your location, and your timeframe. We’ll respond quickly with next steps.',
                },
                {
                  n: '02',
                  t: 'Consultation',
                  d: 'We walk the site, clarify scope, and align on budget ranges before we schedule work.',
                },
                {
                  n: '03',
                  t: 'Execution',
                  d: 'We manage materials, protect your home, and coordinate crews to keep the project moving.',
                },
                {
                  n: '04',
                  t: 'Final Walkthrough',
                  d: 'We finish strong: punch list, cleanup, and a walkthrough that leaves you confident.',
                },
              ].map((x) => (
                <div key={x.n} className="card p-6">
                  <p className="text-xs font-medium tracking-[0.22em] text-white/60">
                    {x.n}
                  </p>
                  <p className="mt-3 text-lg font-semibold text-white">{x.t}</p>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    {x.d}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Service Area */}
        <section id="area" className="section border-t border-white/10">
          <div className="container-max">
            <SectionHeading
              kicker="Service Area"
              title="Orange County + Los Angeles."
              desc="We focus on neighborhoods where craftsmanship and discretion matter. If you’re nearby, ask—chances are we can help."
            />

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="card p-7">
                <p className="text-sm font-semibold text-white">Orange County</p>
                <ul className="mt-4 grid gap-2 text-sm text-white/75 sm:grid-cols-2">
                  {[
                    'Newport Beach',
                    'Corona del Mar',
                    'Laguna Beach',
                    'Huntington Beach',
                    'Irvine',
                    'Costa Mesa',
                  ].map((x) => (
                    <li key={x} className="rounded-xl border border-white/10 bg-ink-900/40 px-4 py-2">
                      {x}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card p-7">
                <p className="text-sm font-semibold text-white">Los Angeles</p>
                <ul className="mt-4 grid gap-2 text-sm text-white/75 sm:grid-cols-2">
                  {[
                    'Beverly Hills',
                    'Brentwood',
                    'Pacific Palisades',
                    'West Hollywood',
                    'Santa Monica',
                    'Manhattan Beach',
                  ].map((x) => (
                    <li key={x} className="rounded-xl border border-white/10 bg-ink-900/40 px-4 py-2">
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 card p-7">
              <p className="text-sm leading-relaxed text-white/70">
                Based in <span className="font-semibold text-white">Huntington Beach</span> at{' '}
                <span className="text-white">21060 Pacific City Cir Unit 6208</span>. We typically schedule
                walkthroughs across OC and LA within 24–72 hours depending on scope.
              </p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section border-t border-white/10">
          <div className="container-max">
            <SectionHeading
              kicker="Contact"
              title="Request a quote"
              desc="Send the details below and we’ll follow up with clear next steps. For emergencies, include a short note about urgency."
            />

            <div className="grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="card p-7">
                  <p className="text-sm font-semibold text-white">What happens next</p>
                  <div className="mt-4 grid gap-3">
                    {[
                      {
                        t: 'We confirm scope',
                        d: 'A quick call/text to lock in details and timeline.',
                      },
                      {
                        t: 'We schedule a walkthrough',
                        d: 'On-site consultation for accurate pricing and planning.',
                      },
                      {
                        t: 'You get a clear plan',
                        d: 'Scope, options, and the path to a clean finish.',
                      },
                    ].map((x) => (
                      <div
                        key={x.t}
                        className="rounded-2xl border border-white/10 bg-ink-900/40 p-4"
                      >
                        <p className="text-sm font-semibold text-white">{x.t}</p>
                        <p className="mt-1 text-sm text-white/70">{x.d}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs font-medium uppercase tracking-[0.22em] text-white/60">
                      Direct
                    </p>
                    <p className="mt-2 text-sm text-white/70">
                      Phone:{' '}
                      <span className="font-semibold text-white">(###) ###-####</span>
                      <span className="text-white/50"> (placeholder)</span>
                    </p>
                    <p className="mt-1 text-sm text-white/70">
                      Email:{' '}
                      <span className="font-semibold text-white">hello@cnectrservices.com</span>
                      <span className="text-white/50"> (placeholder)</span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="card p-7">
                  <form action="/api/contact" method="POST" className="grid gap-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="grid gap-2">
                        <span className="text-sm font-medium text-white/80">Name</span>
                        <input
                          name="name"
                          required
                          className="h-11 rounded-xl border border-white/10 bg-ink-900/50 px-4 text-white placeholder:text-white/35 outline-none ring-0 focus:border-copper-500"
                          placeholder="Full name"
                        />
                      </label>
                      <label className="grid gap-2">
                        <span className="text-sm font-medium text-white/80">Phone</span>
                        <input
                          name="phone"
                          required
                          inputMode="tel"
                          className="h-11 rounded-xl border border-white/10 bg-ink-900/50 px-4 text-white placeholder:text-white/35 outline-none focus:border-copper-500"
                          placeholder="(___) ___-____"
                        />
                      </label>
                    </div>

                    <label className="grid gap-2">
                      <span className="text-sm font-medium text-white/80">Email</span>
                      <input
                        name="email"
                        type="email"
                        required
                        className="h-11 rounded-xl border border-white/10 bg-ink-900/50 px-4 text-white placeholder:text-white/35 outline-none focus:border-copper-500"
                        placeholder="you@domain.com"
                      />
                    </label>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="grid gap-2">
                        <span className="text-sm font-medium text-white/80">Project Type</span>
                        <select
                          name="projectType"
                          required
                          className="h-11 rounded-xl border border-white/10 bg-ink-900/50 px-4 text-white outline-none focus:border-copper-500"
                          defaultValue=""
                        >
                          <option value="" disabled>
                            Select one
                          </option>
                          <option value="Handyman">Handyman</option>
                          <option value="Renovation">Renovation</option>
                          <option value="Emergency">Emergency</option>
                          <option value="Other">Other</option>
                        </select>
                      </label>
                      <label className="grid gap-2">
                        <span className="text-sm font-medium text-white/80">Address</span>
                        <input
                          name="address"
                          required
                          className="h-11 rounded-xl border border-white/10 bg-ink-900/50 px-4 text-white placeholder:text-white/35 outline-none focus:border-copper-500"
                          placeholder="Project address"
                        />
                      </label>
                    </div>

                    <label className="grid gap-2">
                      <span className="text-sm font-medium text-white/80">Project Details</span>
                      <textarea
                        name="details"
                        required
                        rows={5}
                        className="rounded-xl border border-white/10 bg-ink-900/50 px-4 py-3 text-white placeholder:text-white/35 outline-none focus:border-copper-500"
                        placeholder="Tell us what you want to accomplish, any deadlines, and photos/links if available."
                      />
                    </label>

                    <button
                      type="submit"
                      className="mt-2 inline-flex h-12 items-center justify-center rounded-xl bg-copper-500 px-6 text-sm font-semibold text-ink-950 shadow-glow transition hover:bg-copper-400"
                    >
                      Send Request
                    </button>

                    <p className="text-xs text-white/55">
                      By submitting, you agree to be contacted by phone/text/email about this request.
                    </p>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/10 py-12">
          <div className="container-max">
            <div className="grid gap-8 md:grid-cols-3">
              <div>
                <p className="text-sm font-semibold text-white">CNECTR SERVICES</p>
                <p className="mt-2 text-sm text-white/70">
                  Premium handyman and renovation coordination for high-end homes.
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold text-white">Location</p>
                <p className="mt-2 text-sm text-white/70">
                  21060 Pacific City Cir Unit 6208
                  <br />
                  Huntington Beach, CA
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold text-white">Info</p>
                <p className="mt-2 text-sm text-white/70">
                  Phone: (###) ###-#### <span className="text-white/50">(placeholder)</span>
                  <br />
                  Email: hello@cnectrservices.com{' '}
                  <span className="text-white/50">(placeholder)</span>
                  <br />
                  Social: Instagram / Yelp / Nextdoor{' '}
                  <span className="text-white/50">(placeholders)</span>
                  <br />
                  License: #________ <span className="text-white/50">(placeholder)</span>
                </p>
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
              <p>© {new Date().getFullYear()} CNECTR SERVICES. All rights reserved.</p>
              <p>Craftsmanship • Communication • Clean delivery</p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

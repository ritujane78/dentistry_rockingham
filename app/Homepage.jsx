const services = [
  [
    "01",
    "Preventive care",
    "Regular exams and cleanings to help keep your smile healthy.",
  ],
  [
    "02",
    "Restorative dentistry",
    "Personalized treatment to restore comfort and confidence.",
  ],
  [
    "03",
    "Cosmetic dentistry",
    "Thoughtful options to help you feel great about your smile.",
  ],
];

function Brand({ light = false }) {
  return (
    <a
      href="#"
      aria-label="Rockingham Smiles home"
      className={`flex items-center gap-2.5 text-[13px] font-bold tracking-[.12em] ${light ? "text-[#fbfaf6]" : "text-[#173f36]"}`}
    >
      <span
        className={`grid h-9 w-9 place-items-center rounded-full border ${light ? "border-[#fbfaf6]" : "border-[#173f36]"}`}
      >
        <svg
          viewBox="0 0 40 40"
          className="h-7 w-7 fill-none stroke-current stroke-[1.8]"
          aria-hidden="true"
        >
          <path d="M4 27 15 10l7 10 4-5 10 12" />
          <path d="M16 20c0-3 2-5 5-5s5 2 5 5c0 4-2 6-3 9-.5 1-1 1-2 1s-1.5 0-2-1c-1-3-3-5-3-9Z" />
        </svg>
      </span>
      <span>
        ROCKINGHAM
        <small className="mt-1 block text-[7px] font-medium tracking-[.18em]">
          SMILES · HARRISONBURG, VA
        </small>
      </span>
    </a>
  );
}
function Arrow() {
  return (
    <span aria-hidden="true" className="text-base">
      ↗
    </span>
  );
}

export default function Home() {
  return (
    <main className="bg-[#fbfaf6] font-sans text-[#173f36]">
      <div className="flex h-[34px] items-center justify-center gap-2 bg-[#173f36] px-3 text-center text-[9px] tracking-[.08em] text-white sm:text-[10px]">
        CARE · COMFORT · CONFIDENCE <span className="text-[#9fb49a]">·</span>{" "}
        HARRISONBURG, VIRGINIA
      </div>
      <header className="relative z-10 flex h-[76px] items-center justify-between px-[6%] lg:h-[86px] lg:px-[7.2%]">
        <Brand />
        <nav className="hidden items-center gap-9 text-[11px] text-[#173f36]/75 md:flex">
          <a className="hover:text-[#748a70]" href="#care">
            Our care
          </a>
          <a className="hover:text-[#748a70]" href="#about">
            Our team
          </a>
          <a className="hover:text-[#748a70]" href="#approach">
            Our approach
          </a>
          <a className="hover:text-[#748a70]" href="#contact">
            Visit us
          </a>
        </nav>
        <a
          className="hidden items-center gap-4 bg-[#214c40] px-5 py-3.5 text-[11px] font-semibold text-white hover:bg-[#173f36] md:flex"
          href="#contact"
        >
          Request an appointment <Arrow />
        </a>
        <a
          className="grid h-9 w-9 place-items-center rounded-full bg-[#214c40] text-white md:hidden"
          href="#contact"
          aria-label="Contact Rockingham Smiles"
        >
          ↗
        </a>
      </header>
      <section className="grid bg-[#f5f4ec] md:min-h-[570px] md:grid-cols-[48%_52%] md:pl-[7%] lg:min-h-[610px] lg:pl-[10.5%]">
        <div className="px-[8%] pb-10 pt-16 md:px-[7%] md:pb-[72px] md:pt-[88px] lg:pt-[104px]">
          <div className="flex items-center gap-2.5 text-[8px] font-semibold tracking-[.16em] text-[#173f36]/60">
            <span className="h-px w-[22px] bg-[#748a70]" /> CARE · COMFORT ·
            CONFIDENCE
          </div>
          <h1 className="mb-[22px] mt-[26px] font-serif text-[58px] leading-[.99] tracking-[-.035em] sm:text-[68px] lg:text-[82px]">
            A healthy smile
            <br />
            starts with <em className="font-normal text-[#748a70]">trust.</em>
          </h1>
          <p className="max-w-[350px] text-[13px] leading-[1.85] text-[#173f36]/65">
            At Rockingham Smiles, we want every visit to feel comfortable and
            personal. Our team is here to listen, answer your questions, and
            care for your smile with confidence.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a
              className="inline-flex items-center gap-5 bg-[#214c40] px-5 py-4 text-[11px] font-semibold text-white hover:bg-[#173f36]"
              href="tel:+15404333747"
            >
              Call our office <Arrow />
            </a>
            <a
              className="inline-flex items-center gap-3 text-[10px] font-semibold"
              href="#care"
            >
              Explore our care <span className="text-base">↓</span>
            </a>
          </div>
          <div className="mt-12 hidden items-center gap-3 font-serif text-sm leading-tight text-[#173f36]/65 md:flex lg:mt-[74px]">
            <span className="text-3xl text-[#748a70]">✳</span>
            <span>
              Care. Comfort.
              <br />
              Confidence.
            </span>
          </div>
        </div>
        <div
          role="img"
          aria-label="A welcoming dental care team"
          className="relative min-h-[350px] bg-cover bg-center md:min-h-[570px] lg:min-h-[610px]"
          style={{
            backgroundImage:
              "linear-gradient(180deg,rgba(20,50,41,.02),rgba(20,50,41,.10)),url('https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1800&q=88')",
          }}
        >
          <div className="absolute -top-10 right-5 grid h-[82px] w-[82px] -rotate-6 place-content-center rounded-full bg-[#748a70] text-center text-[8px] leading-[1.4] tracking-[.14em] text-white md:-left-[51px] md:right-auto md:top-[74px] md:h-[104px] md:w-[104px]">
            YOUR
            <br />
            SMILE
            <br />
            MATTERS
            <br />
            <b className="mt-1 text-sm">✳</b>
          </div>
          <div className="absolute inset-x-6 bottom-5 flex justify-between text-[9px] tracking-[.08em] text-white drop-shadow">
            <span>HARRISONBURG, VIRGINIA</span>
            <span>Care · Comfort · Confidence</span>
          </div>
        </div>
      </section>
      <section className="grid grid-cols-2 gap-x-3 gap-y-4 border-b border-[#173f36]/10 px-[8%] py-6 sm:flex sm:min-h-[100px] sm:items-center sm:justify-center sm:gap-7 lg:gap-10">
        <div className="flex items-center gap-2.5">
          <span className="text-lg text-[#748a70]">✳</span>
          <p className="mb-0 font-serif text-[13px]">Care that listens</p>
        </div>
        <span className="hidden h-6 w-px bg-[#173f36]/15 sm:block" />
        <div className="flex items-center gap-2.5">
          <span className="text-lg text-[#748a70]">♡</span>
          <p className="mb-0 font-serif text-[13px]">Comfort comes first</p>
        </div>
        <span className="hidden h-6 w-px bg-[#173f36]/15 sm:block" />
        <div className="flex items-center gap-2.5">
          <span className="text-lg text-[#748a70]">✧</span>
          <p className="mb-0 font-serif text-[13px]">Confident smiles</p>
        </div>
        <a
          className="col-span-2 text-[9px] font-semibold tracking-[.12em] text-[#748a70] sm:ml-2"
          href="https://rockinghamsmiles.org/"
        >
          ROCKINGHAM SMILES · HARRISONBURG, VA
        </a>
      </section>
      <section
        className="px-[8%] py-[76px] md:px-[12%] md:py-[110px]"
        id="about"
      >
        <div className="flex items-center gap-2.5 text-[8px] font-semibold tracking-[.16em] text-[#173f36]/60">
          <span className="h-px w-[22px] bg-[#748a70]" /> MEET YOUR DENTAL TEAM
        </div>
        <div className="mt-6 grid items-end gap-5 md:grid-cols-[1fr_.65fr] md:gap-[9%]">
          <h2 className="mb-0 font-serif text-[46px] leading-[1.04] tracking-[-.025em] md:text-[64px]">
            Good dentistry
            <br />
            begins with
            <br />
            <em className="font-normal text-[#748a70]">good people.</em>
          </h2>
          <div>
            <p className="mb-5 text-[12px] leading-[1.9] text-[#173f36]/65">
              Dr. Atul Agrawal, DDS, and Dr. Nancy Bansal, DMD, welcome you to
              Rockingham Smiles. We’re proud to care for our Harrisonburg
              community with a focus on care, comfort, and confidence.
            </p>
            <a
              className="inline-flex items-center gap-3 text-[10px] font-semibold"
              href="#contact"
            >
              Get in touch <Arrow />
            </a>
          </div>
        </div>
        <div
          role="img"
          aria-label="A welcoming, sunlit dental office"
          className="relative mt-9 h-[280px] bg-cover bg-center md:mt-12 md:h-[385px]"
          style={{
            backgroundImage:
              "linear-gradient(0deg,rgba(21,51,43,.18),transparent 50%),url('https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1800&q=85')",
          }}
        >
          <span className="absolute bottom-5 left-6 font-serif text-lg text-white">
            Your smile is in caring hands.
          </span>
        </div>
      </section>
      <section
        className="bg-[#dfe8dc] px-[8%] py-[72px] md:px-[12%] md:py-[100px]"
        id="care"
      >
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2.5 text-[8px] font-semibold tracking-[.16em] text-[#173f36]/60">
              <span className="h-px w-[22px] bg-[#748a70]" /> DENTAL CARE FOR
              YOUR SMILE
            </div>
            <h2 className="mb-0 mt-5 font-serif text-[46px] leading-[1.04] tracking-[-.025em] md:text-[60px]">
              Care that brings
              <br />
              <em className="font-normal text-[#748a70]">confidence.</em>
            </h2>
          </div>
          <p className="mb-1 max-w-[260px] text-[12px] leading-[1.9] text-[#173f36]/65">
            We’ll take time to understand what you need and help you feel at
            ease at every step.
          </p>
        </div>
        <div className="mt-8 grid gap-3 md:grid-cols-3">
          {services.map(([number, title, text]) => (
            <a
              href="#"
              key={number}
              className="group flex min-h-[220px] flex-col bg-[#fbfaf6] p-6 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center justify-between text-[8px] tracking-[.11em] text-[#173f36]/50">
                <span>{number} / 03</span>
                <span className="grid h-9 w-9 place-items-center rounded-full bg-[#f5f4ec] text-lg text-[#748a70]">
                  ✳
                </span>
              </div>
              <h3 className="mb-2 mt-5 font-serif text-2xl font-normal">
                {title}
              </h3>
              <p className="mb-5 max-w-[240px] text-[10px] leading-[1.7] text-[#173f36]/60">
                {text}
              </p>
              <span className="mt-auto flex items-center justify-between text-[9px] font-semibold">
                Learn more <Arrow />
              </span>
            </a>
          ))}
        </div>
      </section>
      <section
        className="relative overflow-hidden bg-[#173f36] px-5 py-[75px] text-center text-[#fbfaf6] md:py-[100px]"
        id="approach"
      >
        <span className="absolute -left-1 top-5 font-serif text-[180px] leading-none text-white/5">
          “
        </span>
        <div className="relative flex items-center justify-center gap-2.5 text-[8px] font-semibold tracking-[.16em] text-white/70">
          <span className="h-px w-[22px] bg-[#748a70]" /> A WARM WELCOME IN
          HARRISONBURG
        </div>
        <blockquote className="relative mb-7 mt-8 font-serif text-[35px] leading-[1.18] md:text-[49px]">
          Care. Comfort.
          <br />
          <em className="font-normal text-[#dfe8dc]">Confidence.</em>
        </blockquote>
        <div className="flex items-center justify-center gap-3 text-left text-[9px] tracking-[.08em]">
          <span className="grid h-[29px] w-[29px] place-items-center rounded-full bg-[#dfe8dc] font-serif text-[#173f36]">
            R
          </span>
          <span>
            ROCKINGHAM SMILES
            <small className="mt-1 block text-[7px] tracking-[.1em] text-white/65">
              YOUR HARRISONBURG DENTAL TEAM
            </small>
          </span>
        </div>
      </section>
      <section
        className="relative overflow-hidden bg-[#f5f4ec] px-5 py-[72px] text-center md:py-[95px]"
        id="contact"
      >
        <span className="absolute right-[12%] top-[12%] text-5xl text-[#748a70]/30">
          ✳
        </span>
        <div className="flex items-center justify-center gap-2.5 text-[8px] font-semibold tracking-[.16em] text-[#173f36]/60">
          <span className="h-px w-[22px] bg-[#748a70]" /> WE’RE HERE WHEN YOU’RE
          READY
        </div>
        <h2 className="mb-4 mt-6 font-serif text-[44px] leading-[1.04] md:text-[60px]">
          Let’s help you
          <br />
          <em className="font-normal text-[#748a70]">love your smile.</em>
        </h2>
        <p className="mx-auto mb-6 max-w-[350px] text-[11px] leading-[1.8] text-[#173f36]/65">
          Call our friendly team to ask a question or request your next
          appointment.
        </p>
        <a
          className="inline-flex items-center gap-5 bg-[#748a70] px-5 py-4 text-[11px] font-semibold text-white hover:bg-[#214c40]"
          href="tel:+15404333747"
        >
          Call (540) 433-3747 <Arrow />
        </a>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-[8px] tracking-[.12em] text-[#173f36]/60">
          <span>1741A ERICKSON AVE · HARRISONBURG, VA</span>
          <a
            className="ml-2 font-semibold tracking-normal text-[#173f36]"
            href="mailto:info@rockinghamsmiles.org"
          >
            Email us <Arrow />
          </a>
        </div>
      </section>
      <footer className="bg-[#173f36] px-[8%] pb-5 pt-11 text-[#fbfaf6] md:px-[10%] md:pt-[58px]">
        <div className="grid gap-6 border-b border-white/15 pb-10 md:grid-cols-[1fr_1fr_2fr]">
          <Brand light />
          <p className="mb-0 font-serif text-[17px] leading-[1.5] text-white/75">
            Care. Comfort.
            <br />
            Confidence.
          </p>
          <div className="grid grid-cols-2 gap-x-4 gap-y-6 text-[9px] leading-[1.7] text-white/80 sm:grid-cols-3">
            <div className="flex flex-col gap-2">
              <span className="mb-1 text-[7px] tracking-[.13em] text-white/60">
                COME SAY HELLO
              </span>
              <a href="https://maps.google.com/?q=1741A+Erickson+Ave+Harrisonburg+VA+22801">
                1741A Erickson Ave
                <br />
                Harrisonburg, VA 22801
              </a>
              <a href="tel:+15404333747">(540) 433-3747</a>
              <a href="mailto:info@rockinghamsmiles.org">
                info@rockinghamsmiles.org
              </a>
            </div>
            <div className="flex flex-col gap-2">
              <span className="mb-1 text-[7px] tracking-[.13em] text-white/60">
                TAKE A LOOK
              </span>
              <a href="#care">Our care</a>
              <a href="#about">Our team</a>
              <a href="#contact">Contact us</a>
            </div>
            <div className="flex flex-col gap-2">
              <span className="mb-1 text-[7px] tracking-[.13em] text-white/60">
                ONLINE
              </span>
              <a href="https://rockinghamsmiles.org/">rockinghamsmiles.org</a>
              <a href="#contact">Request a visit</a>
            </div>
          </div>
        </div>
        <div className="flex justify-between pt-4 text-[7px] tracking-[.13em] text-white/60">
          <span>© 2026 ROCKINGHAM SMILES</span>
          <span>
            CARE · COMFORT · CONFIDENCE <b className="text-[#9fb49a]">✳</b>
          </span>
          <a href="#">PRIVACY</a>
        </div>
      </footer>
    </main>
  );
}

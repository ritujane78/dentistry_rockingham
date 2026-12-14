import Header from "./_components/Header";
import Footer from "./_components/Footer";
import Arrow from "./_components/Arrow";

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

export default function Home() {
  return (
    <main className="bg-paper font-sans text-pine">
      <Header />

      {/* HERO */}
      <section className="grid bg-cream md:min-h-[570px] md:grid-cols-[46%_54%] md:pl-[3%] lg:min-h-[610px] lg:pl-[4%]">
        <div className="px-[4%] pb-10 pt-16 md:px-[3%] md:pb-[72px] md:pt-[88px] lg:pt-[104px]">
          <div className="flex items-center gap-2.5 text-[8px] font-semibold tracking-[.16em] text-pine/60">
            <span className="h-px w-[22px] bg-moss" />
            CARE · COMFORT · CONFIDENCE
          </div>

          <h1 className="mb-[22px] mt-[26px] font-serif text-[58px] leading-[.99] tracking-[-.035em] sm:text-[68px] lg:text-[82px]">
            A healthy smile
            <br />
            starts with <em className="font-normal text-forest">trust.</em>
          </h1>

          <p className="max-w-[350px] text-[13px] leading-[1.85] text-pine/65">
            At Rockingham Smiles, we want every visit to feel comfortable and
            personal. Our team is here to listen, answer your questions, and
            care for your smile with confidence.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a
              className="inline-flex items-center gap-5 bg-forest px-5 py-4 text-[11px] font-semibold text-white transition-colors hover:bg-pine"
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

          <div className="mt-100 hidden items-center gap-3 font-serif text-sm leading-tight text-pine/65 md:flex lg:mt-[74px]">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-sage text-xl text-pine">
              ✳︎
            </span>
            <span>Care. Comfort. Confidence.</span>
          </div>
        </div>

        <div
          role="img"
          aria-label="A welcoming dental care team"
          className="relative min-h-[350px] bg-cover bg-center md:min-h-[570px] lg:min-h-[610px]"
          style={{
            backgroundImage:
              "linear-gradient(110deg,rgba(81,38,56,.30),rgba(155,82,109,.12)),url('https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1800&q=88')",
          }}
        >
          <div className="absolute -top-10 right-5 grid h-[82px] w-[82px] -rotate-6 place-content-center rounded-full bg-moss text-center text-[11px] font-bold leading-[1.4] tracking-[.14em] text-white md:-left-[51px] md:right-auto md:top-[74px] md:h-[104px] md:w-[104px]">
            YOUR
            <br />
            SMILE
            <br />
            MATTERS
            <br />
          </div>

          <div className="absolute inset-x-6 bottom-5 flex justify-between text-[9px] tracking-[.08em] text-white drop-shadow">
            <span>HARRISONBURG, VIRGINIA</span>
            <span>Care · Comfort · Confidence</span>
          </div>
        </div>
      </section>

      {/* TRUST POINTS */}
      <section className="grid grid-cols-2 gap-x-3 gap-y-4 border-b border-pine/10 px-[5%] py-6 sm:flex sm:min-h-[100px] sm:items-center sm:justify-center sm:gap-7 lg:gap-14">
        <div className="flex items-center gap-2.5">
          <span className="grid place-items-center text-xl text-pine">✳︎</span>
          <p className="mb-0 font-serif text-[13px]">Care that listens</p>
        </div>

        <span className="hidden h-6 w-px bg-pine/15 sm:block" />

        <div className="flex items-center gap-2.5">
          <span className="text-lg text-moss">♡</span>
          <p className="mb-0 font-serif text-[13px]">Comfort comes first</p>
        </div>

        <span className="hidden h-6 w-px bg-pine/15 sm:block" />

        <div className="flex items-center gap-2.5">
          <span className="text-lg text-moss">✧</span>
          <p className="mb-0 font-serif text-[13px]">Confident smiles</p>
        </div>

        <a
          className="col-span-2 text-[9px] font-semibold tracking-[.12em] text-moss sm:ml-2"
          href="https://rockinghamsmiles.org/"
        >
          ROCKINGHAM SMILES · HARRISONBURG, VA
        </a>
      </section>

      {/* ABOUT / DENTAL TEAM */}

      <section
        id="about"
        className="relative isolate flex min-h-[75svh] w-full flex-col justify-between overflow-hidden px-[4%] py-10 sm:min-h-[80svh] sm:py-12 md:px-[3%] md:py-14 lg:min-h-[85svh] lg:px-[2%] lg:py-16"
      >
        {/* Background image */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-2 scale-105 bg-cover bg-center blur-sm"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1777331903190-341a3dd0441b?auto=format&fit=crop&w=1800&q=85')",
          }}
        />

        {/* Full-section black gradient overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-1 bg-gradient-to-r from-black/90 via-black/65 to-black/20"
        />

        {/* Top content */}
        <div>
          <div className="flex items-center gap-2.5 text-[8px] font-bold tracking-[.16em] text-cream/70 ">
            <span className="h-px w-[22px] bg-moss" />
            MEET YOUR DENTAL TEAM
          </div>

          <h3 className="mt-8 w-full rounded-sm px-5 py-4 font-serif text-[clamp(2.25rem,5.5vw,65px)]  leading-[1.04] tracking-[-.025em] text-cream sm:px-7 sm:py-5">
            Good dentistry begins with{" "}
            <em className="ml-2 italic text-[#A64F70] bg-gradient-to-r from-black/60 via-black/60 to-black/1 px-2 pt-0 pb-2">
              good people.
            </em>
          </h3>
        </div>

        {/* Bottom content */}
        <div className="mt-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10">
          <p className="mb-0 w-full rounded-sm bg-gradient-to-r from-black/60 via-black/20 to-black/1 px-5 py-4 text-[clamp(18px,2.4vw,35px)] leading-[1.5] text-cream sm:px-7 sm:py-5">
            <span className="font-extrabold text-[#A64F70]">
              Dr. Atul Agrawal
            </span>
            , DDS, and{" "}
            <span className="font-extrabold text-[#A64F70]">
              Dr. Nancy Bansal
            </span>
            , DMD, welcome you to Rockingham Smiles. We’re proud to care for our
            Harrisonburg community with a focus on care, comfort, and
            confidence.
          </p>

          <a
            className="inline-flex w-fit shrink-0 items-center gap-3 text-[10px] font-bold text-cream transition-colors bg-gradient-to-r from-black/60 via-black/60 to-black/1 pl-1"
            href="#contact"
          >
            Get in touch <Arrow />
          </a>
        </div>
      </section>

      {/* SERVICES */}
      <section
        className="relative isolate w-full overflow-hidden px-[4%] py-6 sm:py-8 md:px-[3%] md:py-10 lg:px-[2%] lg:py-12"
        id="care"
      >
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2.5 text-[8px] font-semibold tracking-[.16em] text-pine/60">
              <span className="h-px w-[22px] bg-moss" />
              DENTAL CARE FOR YOUR SMILE
            </div>

            <h2 className="mb-0 mt-5 font-serif text-[46px] leading-[1.04] tracking-[-.025em] md:text-[60px]">
              Care that brings
              <em className="font-normal text-forest"> confidence.</em>
            </h2>
          </div>

          <p className="mb-1 max-w-[260px] text-[12px] leading-[1.9] text-pine/65">
            We’ll take time to understand what you need and help you feel at
            ease at every step.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {services.map(([number, title, text]) => (
            <a
              href="#"
              key={number}
              className="group flex min-h-[250px] flex-col bg-paper p-7 transition hover:-translate-y-1 hover:shadow-lg lg:p-9"
            >
              <div className="flex items-center justify-between text-[8px] tracking-[.11em] text-pine/50">
                <span>{number} / 03</span>
              </div>

              <h3 className="mb-2 mt-5 font-serif text-2xl font-normal">
                {title}
              </h3>

              <p className="mb-5 max-w-[240px] text-[10px] leading-[1.7] text-pine/60">
                {text}
              </p>

              <span className="mt-auto flex items-center justify-between text-[9px] font-semibold">
                Learn more <Arrow />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* APPROACH */}
      <section
        className="relative overflow-hidden bg-pine px-5 py-[75px] text-center text-paper md:py-[100px]"
        id="approach"
      >
        <span className="absolute -left-1 top-5 font-serif text-[180px] leading-none text-white/5">
          “
        </span>

        <div className="relative flex items-center justify-center gap-2.5 text-[8px] font-semibold tracking-[.16em] text-white/70">
          <span className="h-px w-[22px] bg-moss" />A WARM WELCOME IN
          HARRISONBURG
        </div>

        <blockquote className="relative mb-7 mt-8 font-serif text-[35px] leading-[1.18] md:text-[49px]">
          Care. Comfort.
          <br />
          <em className="font-normal text-sage">Confidence.</em>
        </blockquote>

        <div className="flex items-center justify-center gap-3 text-left text-[9px] tracking-[.08em]">
          <span className="grid h-[29px] w-[29px] place-items-center rounded-full bg-sage font-serif text-pine">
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

      {/* CONTACT */}
      <section
        className="relative overflow-hidden bg-cream px-5 py-[72px] text-center md:py-[95px]"
        id="contact"
      >
        <span className="absolute right-[12%] top-[12%] text-5xl text-moss/30">
          ✳
        </span>

        <div className="flex items-center justify-center gap-2.5 text-[8px] font-semibold tracking-[.16em] text-pine/60">
          <span className="h-px w-[22px] bg-moss" />
          WE’RE HERE WHEN YOU’RE READY
        </div>

        <h2 className="mb-4 mt-6 font-serif text-[44px] leading-[1.04] md:text-[60px]">
          Let’s help you
          <br />
          <em className="font-normal text-forest">love your smile.</em>
        </h2>

        <p className="mx-auto mb-6 max-w-[350px] text-[11px] leading-[1.8] text-pine/65">
          Call our friendly team to ask a question or request your next
          appointment.
        </p>
        <div className="inline-flex flex-col justify-center items-center">
          <a
            className="inline-flex items-center gap-5 bg-forest px-5 py-4 text-[11px] font-semibold text-white transition-colors hover:bg-pine"
            href="tel:+15404333747"
          >
            Call (540) 433-3747 <Arrow />
          </a>
          <a
            className="mt-4 ml-2 font-semibold tracking-normal text-pine inline-flex items-center gap-2 text-sm w-auto"
            href="mailto:info@rockinghamsmiles.org"
          >
            Email us <Arrow />
          </a>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-[10px] tracking-[.12em] text-pine">
          <span>1741A ERICKSON AVE · HARRISONBURG, VA</span>
        </div>
      </section>

      <Footer />
    </main>
  );
}

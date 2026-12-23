import Header from "./_components/Header";
import Footer from "./_components/Footer";
import Arrow from "./_components/Arrow";
import CircularPortraitGallery from "./_components/CircularPortraitGallery";
import Image from "next/image";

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
    <main className="bg-paper font-sans text-pine text-ce">
      <Header />

      {/* HERO */}
      <section className="grid bg-cream md:min-h-[570px] md:grid-cols-[46%_54%] md:pl-[3%] lg:min-h-[610px] lg:pl-[4%]">
        {/* TEXT CONTENT */}
        <div className="px-[10%] pb-10 pt-4  md:px-[3%] md:pb-[72px] md:pt-[88px] lg:pt-[104px]">
          <div className="flex items-center gap-2.5 text-[10px] font-semibold tracking-[.16em] text-pine/60">
            <span className="sm:ml-0 ml-10 h-px w-[22px] bg-moss" />
            CARE · COMFORT · CONFIDENCE
          </div>

          <h1 className="mb-[22px] mt-[26px] font-serif text-[48px] text-center sm:text-left text-black leading-[.99] tracking-[-.035em] sm:text-[68px] lg:text-[82px]">
            Where Your
            <br />
            Smile Comes <em className="font-normal text-forest">First</em>
          </h1>

          <div className="relative -mx-[10%] mb-7 min-h-[350px] overflow-hidden md:hidden">
            <CircularPortraitGallery />
          </div>

          <p className="max-w-[350px] sm:max-w-full text-[22px] leading-[1.85] text-pine/65">
            At Rockingham Smiles, we believe great dental care starts with
            listening. Our friendly team takes the time to understand your
            needs, make you feel at ease, and provide personalized care to keep
            your smile healthy and confident.
          </p>

          <div className="mt-7 flex flex-wrap items-center md:justify-start justify-center gap-x-7 gap-y-4">
            <a
              className="inline-flex items-center gap-5 bg-forest px-5 py-4 text-[100%] font-semibold text-white transition-colors hover:bg-pine"
              href="tel:+15404333747"
            >
              Call our office <Arrow />
            </a>

            <a
              className="inline-flex items-center gap-3 text-[100%] font-semibold"
              href="#care"
            >
              Explore our care <span className="text-base">↓</span>
            </a>
          </div>
        </div>

        {/* GALLERY - DESKTOP ONLY */}
        <div className="relative hidden min-h-[390px] w-full overflow-hidden bg-cream md:block md:min-h-[570px] lg:min-h-[610px]">
          <div className="flex h-full min-h-[570px] items-center px-[3%] pt-8 lg:min-h-[610px]">
            <CircularPortraitGallery />
          </div>

          {/* Decorative badge */}
          <div className="absolute right-5 top-3 z-20 grid h-[82px] w-[82px] -rotate-6 place-content-center rounded-full bg-pine text-center text-[11px] font-bold leading-[1.4] tracking-[.14em] text-white md:left-3 md:right-auto md:top-5 md:h-[104px] md:w-[104px]">
            YOUR
            <br />
            SMILE
            <br />
            MATTERS
          </div>

          {/* Bottom caption */}
          <div className="absolute inset-x-6 bottom-3 z-20 flex justify-between text-[9px] tracking-[.08em] text-pine/80">
            <span>HARRISONBURG, VIRGINIA</span>
            <span>CARE · COMFORT · CONFIDENCE</span>
          </div>
        </div>
      </section>

      {/* TRUST POINTS */}
      <section className="page-gutter  gap-x-2 gap-y-4 border-b border-pine/10 py-6 sm:min-h-[100px]  text-[11px] sm:text-xl items-center justify-center sm:gap-7 lg:gap-14 flex">
        <div className="flex items-center gap-2.5">
          <span className="grid place-items-center text-pine">✳︎</span>
          <p className="mb-0 font-serif">Care that listens</p>
        </div>

        <span className="hidden h-6 w-px bg-pine/15 sm:block" />

        <div className="flex items-center gap-2.5">
          <span className=" text-moss">♡</span>
          <p className="mb-0 font-serif">Comfort comes first</p>
        </div>

        <span className="hidden h-6 w-px bg-pine/15 sm:block" />

        <div className="flex items-center gap-2.5">
          <span className="text-moss">✧</span>
          <p className="mb-0 font-serif">Confident smiles</p>
        </div>
      </section>

      {/* ABOUT / DENTAL TEAM */}

      <section
        id="about"
        className="page-gutter relative isolate flex min-h-[20svh] w-full flex-col justify-between overflow-hidden pt-6 pb-6 sm:min-h-[80svh] sm:py-12 md:px-[3%] md:py-14 lg:min-h-[85svh] lg:px-[2%] lg:py-16"
      >
        {/* Background image */}
        <Image
          src="/rs-hero.png"
          alt=""
          fill
          priority
          aria-hidden="true"
          className="pointer-events-none -z-20 object-cover blur-md object-[75%_45%]
    sm:object-[70%_25%]"
        />

        {/* Full-section white gradient overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-1 bg-gradient-to-r from-cream/90 via-cream/65 to-cream/20"
        />

        {/* Top content */}
        <div>
          <div className="sm:mt-20 flex items-center justify-center gap-2.5 text-[12px] font-semibold tracking-[.16em] text-pine/60">
            <span className="h-px w-[22px] bg-moss" />
            MEET YOUR DENTAL TEAM
          </div>
          <h2 className="text-center w-full rounded-sm px-5 py-4 font-serif text-[clamp(2.25rem,4.5vw,130px)] leading-[1] tracking-[-.025em] text-black sm:px-7 sm:py-5 ">
            Good dentistry begins with{" "}
            <em className="block bg-none sm:px-2 pb-2 pt-0 italic font-extrabold text-forest sm:mt-0 sm:inline ">
              good people.
            </em>
          </h2>
        </div>

        {/* Bottom content */}
        <div className="mt-6 flex flex-col gap-4 sm:mt-8 md:mt-12 md:flex-row md:items-end md:justify-between md:gap-10">
          <p className="mb-0 rounded-sm text-center  px-5 py-4 text-[clamp(18px,2.4vw,35px)] leading-[1.5] text-black sm:px-7 sm:py-5 ">
            <span className="whitespace-nowrap font-extrabold text-forest">
              Dr. Atul Agrawal
            </span>
            , DDS, and{" "}
            <span className="whitespace-nowrap font-extrabold text-forest">
              Dr. Nancy Bansal
            </span>
            , DMD, welcome you to Rockingham Smiles. We’re proud to care for our
            Harrisonburg community with a focus on care, comfort, and
            confidence.
          <a
            className="flex items-center justify-center md:justify-end mt-10 text-right gap-3 text-[12px] font-bold text-black transition-colors "
            href="#contact"
          >
            Get in touch <Arrow />
          </a>
          </p>

        </div>
      </section>

      {/* SERVICES */}
      <section
        className="page-gutter relative isolate w-full overflow-hidden px-[4%] py-6 sm:py-8 md:px-[3%] md:py-10 lg:px-[2%] lg:py-12 text-center"
        id="care"
      >
        <div className="page-gutter sm:px-0 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-center justify-center gap-2.5 text-[12px] font-semibold tracking-[.16em] text-pine/60">
              <span className="h-px w-[22px] bg-moss" />
              DENTAL CARE FOR YOUR SMILE
            </div>

            <h2 className="mb-0 mt-5 font-serif text-[40px] text-center text-black leading-[1.04] tracking-[-.025em] md:text-[60px]">
              Care that brings
              <em className="font-normal text-forest"> confidence.</em>
            </h2>
          </div>

          <div className="mb-1 max-w-full text-[20px] sm:ml-2 leading-[1.9] text-pine/65 ">
            We’ll take time to understand what you need and help you feel at
            ease at every step.
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3 text-[50px]">
          {services.map(([number, title, text]) => (
            <a
              href="#"
              key={number}
              className="group flex min-h-[250px] flex-col bg-paper p-7 transition hover:-translate-y-1 hover:shadow-lg lg:p-9"
            >
              <div className="flex items-center justify-between text-[12px] tracking-[.11em] text-pine/50">
                <span>{number} / 03</span>
              </div>

              <h3 className="mb-2 mt-5 font-serif text-2xl font-normal">
                {title}
              </h3>

              <p className="mb-5 max-w-full text-[15px] leading-[1.7] text-pine/60">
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
        className="page-gutter relative overflow-hidden bg-pine px-5 py-[75px] text-center text-paper md:py-[100px]"
        id="approach"
      >
        <span className="absolute -left-1 top-5 font-serif text-[180px] leading-none text-white/5">
          “
        </span>

        <div className="relative flex items-center justify-center gap-2.5 text-[12px] font-semibold tracking-[.16em] text-white/70">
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
        className="page-gutter relative overflow-hidden bg-cream py-[72px] text-center md:py-[95px]"
        id="contact"
      >
        <div className="flex items-center justify-center gap-2.5 text-[12px] font-semibold tracking-[.16em] text-pine/60">
          <span className="h-px w-[22px] bg-moss" />
          WE’RE HERE WHEN YOU’RE READY
        </div>

        <h2 className="mb-4 mt-6 font-serif text-[40px] text-black leading-[1.04] md:text-[60px]">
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

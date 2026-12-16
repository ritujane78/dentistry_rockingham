"use client";

import { useState } from "react";
import Link from "next/link";
import Arrow from "../_components/Arrow";

const faqs = [
  {
    category: "Getting started",
    questions: [
      {
        question: "Are you accepting new patients?",
        answer:
          "Absolutely! Rockingham Smiles welcomes new patients and families to our practice. Whether you are visiting us for a routine checkup or need help with a specific dental concern, our team is happy to help you get started.",
      },
      {
        question: "What should I expect during my first visit?",
        answer:
          "Your first visit is an opportunity for us to get to know you and understand your dental health needs. We will review your dental history, discuss any concerns, and perform an examination. Our team will explain our findings and help you understand your treatment options.",
      },
      {
        question: "Do you see children?",
        answer:
          "Yes! We welcome patients of different ages and believe that building healthy dental habits early is important. Our team strives to make dental visits comfortable and positive for younger patients.",
      },
      {
        question: "How do I schedule an appointment?",
        answer:
          "Scheduling is easy. Simply give our office a call at (540) 433-3747, and our friendly team will help you find an appointment that works for you.",
      },
    ],
  },
  {
    category: "Insurance & payments",
    questions: [
      {
        question: "Do you accept dental insurance?",
        answer:
          "We understand that dental insurance can be confusing. Please contact our office with your insurance information, and our team will be happy to help you understand your coverage and available options.",
      },
      {
        question: "What payment options are available?",
        answer:
          "We want quality dental care to feel accessible and straightforward. Please contact our office to discuss payment methods and available financial arrangements before your appointment.",
      },
      {
        question: "Can I get an estimate before treatment?",
        answer:
          "Of course. We believe in keeping you informed. After evaluating your dental needs, our team can discuss the recommended treatment, explain the associated costs, and answer your questions before proceeding.",
      },
    ],
  },
  {
    category: "Dental care & treatments",
    questions: [
      {
        question: "How often should I visit the dentist?",
        answer:
          "Many patients benefit from a dental examination and professional cleaning every six months. However, your ideal visit schedule depends on your individual oral health needs. Our team can recommend a schedule that works best for you.",
      },
      {
        question: "What if I have not visited a dentist in years?",
        answer:
          "You are always welcome here, regardless of how long it has been since your last dental visit. There is no need to feel embarrassed. We will meet you where you are, listen to your concerns, and help you take the next step toward a healthier smile.",
      },
      {
        question: "Are dental X-rays necessary?",
        answer:
          "Dental X-rays help us identify issues that may not be visible during a regular examination, such as cavities between teeth or changes below the gumline. We recommend them based on your dental history and individual needs.",
      },
      {
        question: "Can you help with missing or damaged teeth?",
        answer:
          "Yes. Depending on your needs, treatment options may include dental crowns, bridges, dentures, or other restorative procedures. We will evaluate your situation and discuss suitable options with you.",
      },
      {
        question: "Do you offer cosmetic dentistry?",
        answer:
          "Yes! We offer cosmetic dental treatments designed to improve the appearance of your smile. Options include professional teeth whitening, porcelain veneers, dental bonding, and smile makeovers.",
      },
      {
        question: "What should I do if I have a dental emergency?",
        answer:
          "If you experience a dental emergency, please call our office at (540) 433-3747 as soon as possible. Our team can help you understand the next steps and discuss appointment availability. If you have a life-threatening emergency or severe facial swelling affecting breathing or swallowing, seek emergency medical care immediately.",
      },
    ],
  },
  {
    category: "Comfort & experience",
    questions: [
      {
        question: "What if I feel nervous about dental treatment?",
        answer:
          "We understand that visiting the dentist can feel overwhelming for some people. Your comfort matters to us. Our team takes time to listen, explain procedures, and help you feel more at ease throughout your visit.",
      },
      {
        question: "Can I ask questions before deciding on treatment?",
        answer:
          "Absolutely. We encourage every patient to ask questions and understand their treatment options. We want you to feel informed, comfortable, and confident when making decisions about your dental health.",
      },
    ],
  },
];

function FAQItem({ question, answer, isOpen, onClick }) {
  return (
    <div className="border-b border-pine/15">
      <button
        type="button"
        onClick={onClick}
        aria-expanded={isOpen}
        className="group flex w-full items-center justify-between gap-6 py-6 text-left sm:py-7"
      >
        <span className="text-base font-medium leading-relaxed text-pine transition-colors group-hover:text-clay sm:text-lg">
          {question}
        </span>

        <span
          className={`flex size-9 shrink-0 items-center justify-center rounded-full border border-pine/20 text-xl text-pine transition-all duration-300 group-hover:border-clay group-hover:text-clay ${
            isOpen ? "rotate-45 border-clay text-clay" : ""
          }`}
        >
          +
        </span>
      </button>

      <div
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="max-w-3xl pb-7 pr-10 text-sm leading-8 text-pine/70 sm:text-base">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function FAQsContent() {
  const [openQuestion, setOpenQuestion] = useState(null);

  function toggleQuestion(id) {
    setOpenQuestion((current) => (current === id ? null : id));
  }

  return (
    <>
      <main>
        {/* Hero */}
        <section className="bg-cream px-[6%] pt-2 sm:px-[8%] lg:px-[10%] lg:pt-20">
          <div className="flex flex-col sm:flex-row sm:gap-15 justufy-center items-center mx-auto max-w-7xl">
            <div>
              <p className="mb-6 text-[10px] font-semibold tracking-[.24em] text-clay sm:text-xs">
                HERE TO HELP · ROCKINGHAM SMILES
              </p>

              <h1 className="max-w-4xl text-5xl font-light leading-[1.12] tracking-[-.045em] text-pine sm:text-6xl lg:text-7xl">
                Good questions.
                <br />
                <span className="font-semibold">Healthy smiles.</span>
              </h1>
            </div>
            <div className="mt-8 flex flex-col items-center justify-center border-t border-pine/15  md:flex-row md:items-end">
              <p className="max-w-2xl text-sm leading-8 text-pine/70 sm:text-base mb-30 sm:mb-1">
                We believe great dental care begins with understanding. Whether
                you are a new patient or have been visiting us for years, we are
                here to make things simple. Explore some of our frequently asked
                questions below.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ content */}
        <section className="bg-[#F7F7F2] px-[6%] sm:px-[8%] lg:px-[10%] lg:py-32">
          <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[.7fr_1.3fr] lg:gap-24">
            {/* Sidebar */}
            <aside className="h-fit lg:sticky lg:top-32">
              <p className="mb-5 text-[10px] font-semibold tracking-[.22em] text-clay sm:text-xs">
                YOUR QUESTIONS, ANSWERED
              </p>

              <h2 className="max-w-sm text-3xl font-light leading-tight tracking-[-.035em] text-pine sm:text-4xl lg:text-5xl">
                A little more
                <br />
                <span className="font-semibold">peace of mind.</span>
              </h2>

              <p className="mt-6 max-w-sm text-sm leading-7 text-pine/65">
                From your first visit to ongoing dental care, we want you to
                feel comfortable knowing what to expect.
              </p>

              <div className="mt-10 border-l-2 border-clay pl-5">
                <p className="text-xs font-semibold tracking-wider text-pine">
                  NEED A HAND?
                </p>

                <p className="mt-2 text-sm leading-6 text-pine/65">
                  Our friendly team is just a phone call away.
                </p>

                <a
                  href="tel:+15404333747"
                  className="mt-4 inline-block text-base font-semibold text-pine hover:text-clay"
                >
                  (540) 433-3747
                </a>
              </div>
            </aside>

            {/* Questions */}
            <div>
              {faqs.map((group, groupIndex) => (
                <div
                  key={group.category}
                  className={groupIndex === 0 ? "" : "mt-16"}
                >
                  <div className="mb-5 flex items-center gap-4">
                    <span className="text-[10px] font-semibold tracking-[.2em] text-clay">
                      0{groupIndex + 1}
                    </span>

                    <h3 className="text-xl font-semibold tracking-tight text-pine sm:text-2xl">
                      {group.category}
                    </h3>
                  </div>

                  <div>
                    {group.questions.map((item, questionIndex) => {
                      const id = `${groupIndex}-${questionIndex}`;

                      return (
                        <FAQItem
                          key={id}
                          question={item.question}
                          answer={item.answer}
                          isOpen={openQuestion === id}
                          onClick={() => toggleQuestion(id)}
                        />
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="bg-moss px-[6%] py-20 text-paper sm:px-[8%] sm:py-24 lg:px-[10%] lg:py-32">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="mb-6 text-[10px] font-semibold tracking-[.23em] text-paper/60 sm:text-xs">
                WE'RE HERE TO LISTEN
              </p>

              <h2 className="text-4xl font-light leading-tight tracking-[-.04em] sm:text-5xl lg:text-6xl">
                Still have a
                <br />
                <span className="font-semibold">question for us?</span>
              </h2>

              <p className="mt-6 max-w-lg text-sm leading-8 text-paper/65 sm:text-base">
                Every smile is different, and so are your questions. Get in
                touch with our team. We'd love to hear from you.
              </p>
            </div>

            <div className="flex flex-col items-center gap-5">
              <a
                href="tel:+15404333747"
                className="group inline-flex items-center gap-4 border-b border-paper/30 pb-3 text-lg font-medium transition-colors hover:text-paper/65"
              >
                (540) 433-3747
                <Arrow />
              </a>

              <a
                href="mailto:info@rockinghamsmiles.org"
                className="group inline-flex items-center gap-4 border-b border-paper/30 pb-3 text-lg font-medium transition-colors hover:text-paper/65"
              >
                Email our team
                <Arrow />
              </a>

              <Link
                href="/contact"
                className="mt-3 inline-flex items-center gap-4 rounded-full bg-paper px-7 py-4 text-sm font-semibold text-pine transition-all hover:bg-cream"
              >
                Get in touch
                <Arrow />
              </Link>
            </div>
          </div>
        </section>

        <hr />
      </main>
    </>
  );
}

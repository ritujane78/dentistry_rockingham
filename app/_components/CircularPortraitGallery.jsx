
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./CircularPortraitGallery.module.css";

const portraits = [
  { src: "/images/portraits/rs3.jpg", alt: "Smiling young patient" },
  { src: "/images/portraits/rs4.jpg", alt: "Smiling young woman" },
  { src: "/images/portraits/rs10.jpg", alt: "Smiling middle-aged man" },
  { src: "/images/portraits/rs6.jpg", alt: "Smiling senior woman" },
  { src: "/images/portraits/r7.jpg", alt: "Smiling senior man" },
];

export default function CircularPortraitGallery() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timerKey, setTimerKey] = useState(0);

  // Automatically advance 5 seconds after the last interaction
  useEffect(() => {
    const interval = setTimeout(() => {
      setCurrentIndex((current) => (current + 1) % portraits.length);
    }, 5000);

    return () => clearTimeout(interval);
  }, [timerKey, currentIndex]);

  function navigate(direction) {
    setCurrentIndex(
      (current) =>
        (current + direction + portraits.length) % portraits.length
    );

    // Reset the 5-second timer
    setTimerKey((key) => key + 1);
  }

  const visiblePortraits = [
    ...portraits.slice(currentIndex),
    ...portraits.slice(0, currentIndex),
  ];

  return (
    <div className={styles.gallery}>
      <div className={styles.galleryStage}>
        <button
          type="button"
          className={`${styles.arrow} ${styles.previous}`}
          onClick={() => navigate(-1)}
          aria-label="Previous portrait"
        >
          &#8592;
        </button>

        <button
          type="button"
          className={styles.galleryButton}
          onClick={() => navigate(1)}
          aria-label="Show next patient portrait"
        >
          {visiblePortraits.map((person, index) => (
            <div
              key={person.src}
              className={`${styles.card} ${styles[`slot${index}`]}`}
            >
              <Image
                src={person.src}
                alt={person.alt}
                fill
                priority={index === 0}
                sizes="(max-width: 768px) 75vw, 40vw"
                className={styles.photo}
              />

              {/* <span className={styles.clickText}>CLICK ME</span> */}
            </div>
          ))}
        </button>

        <button
          type="button"
          className={`${styles.arrow} ${styles.next}`}
          onClick={() => navigate(1)}
          aria-label="Next portrait"
        >
          &#8594;
        </button>
      </div>

      <div className={styles.galleryFooter}>
        <span>DISCOVER MORE SMILES</span>
        <span>
          {String(currentIndex + 1).padStart(2, "0")}
          {" / "}
          {String(portraits.length).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}

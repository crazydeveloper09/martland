"use client";

import styles from "./page.module.scss";
import {
  Palette,
  MessageSquare,
  User,
  Heart,
  Mail,
  Phone,
  ChevronDown,
} from "lucide-react";
import { FaFacebook } from "react-icons/fa6";
import { motion } from "framer-motion";
import { useRef } from "react";

export default function HomePage() {
const contentRef = useRef<HTMLDivElement>(null);

const scrollToContent = () => {
  contentRef.current?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
};
  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.25,
      },
    },
  };

  const item = {
    hidden: {
      opacity: 0,
      y: 0,
    },
    visible: {
      opacity: 1,
      y: 0,
    },
  };
  return (
    <main className={styles.page}>
      <motion.div
        className={styles.container}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: 0.7,
          ease: "easeOut",
        }}
      >
        <header className={styles.header}>
          <img
            src="/logo.png"
            alt="Martland Studio Barw"
            className={styles.logo}
          />
          <p>Strona martlandstudiobarw.pl jest obecnie w budowie.</p>
          <ChevronDown className={styles.pulseIcon} onClick={scrollToContent} />
        </header>
        <div className={styles.content} ref={contentRef}>
          <motion.section
            className={styles.features}
            variants={container}
            initial="hidden"
            animate="visible"
          >
            <motion.article className={styles.feature} variants={item}>
              <Palette size={42} strokeWidth={1.5} />
              <h3>ANALIZA KOLORYSTYCZNA</h3>
              <p>
                Odkryj kolory, które
                <br />
                najlepiej podkreślają Ciebie.
              </p>
            </motion.article>

            <motion.article className={styles.feature} variants={item}>
              <MessageSquare size={42} strokeWidth={1.5} />
              <h3>KONSULTACJE INDYWIDUALNE</h3>
              <p>
                Spotkania dopasowane
                <br />
                do Twoich potrzeb.
              </p>
            </motion.article>

            <motion.article className={styles.feature} variants={item}>
              <User size={42} strokeWidth={1.5} />
              <h3>PRAKTYCZNA WIEDZA</h3>
              <p>
                Materiały, które
                <br />
                ułatwią Ci codzienne wybory.
              </p>
            </motion.article>

            <motion.article className={styles.feature} variants={item}>
              <Heart size={42} strokeWidth={1.5} />
              <h3>INSPIRACJE I STYL</h3>
              <p>
                Kolor, styl i harmonia
                <br />
                na co dzień.
              </p>
            </motion.article>
          </motion.section>

          <footer className={styles.footer}>
            <div className={styles.footerDivider} />

            <h4>BĄDŹMY W KONTAKCIE</h4>

            <div className={styles.contact}>
              <a href="tel: +48887665405">
                <Phone size={18} />
                +48 887 665 405
              </a>

              <span className={styles.pipe}>|</span>

              <a href="mailto:martlandstudiobarw@gmail.com">
                <Mail size={18} />
                martlandstudiobarw@gmail.com
              </a>
              <span className={styles.pipe}>|</span>

              <a
                href="https://facebook.com/martlandstudiobarw1"
                target="_blank"
              >
                <FaFacebook size={18} />
                Martland - Studio Barw
              </a>
            </div>

            <p className={styles.copyright}>
              © 2026 Martland Studio Barw | Wszelkie prawa zastrzeżone
              <br />
              <br />
              Realizacja: <a href="https://www.maciejsolutions.pl" target="_blank">Maciej Solutions </a>
            </p>
          </footer>
        </div>
      </motion.div>
    </main>
  );
}

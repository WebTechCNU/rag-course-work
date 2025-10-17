import React, { useEffect, useRef } from "react";
import styles from "./nav.module.css";
import { Link } from "react-router-dom";
const WORDS = ["HOME", "ABOUT", "CONTACT", "CHAT","AUTH"];

const Nav: React.FC = () => {
  const lettersContainerRef = useRef<HTMLDivElement | null>(null);
  const allLettersRef = useRef<HTMLSpanElement[]>([]);

  useEffect(() => {
    const container = lettersContainerRef.current;
    if (!container) return;

    const counts: Record<string, number> = {};
    for (const word of WORDS) {
      const local: Record<string, number> = {};
      for (const ch of word) {
        local[ch] = (local[ch] || 0) + 1;
        counts[ch] = Math.max(counts[ch] || 0, local[ch]);
      }
    }

    const pool: string[] = [];
    Object.keys(counts)
      .sort()
      .forEach((ch) => {
        for (let i = 0; i < counts[ch]; i++) pool.push(ch);
      });

    const created: HTMLSpanElement[] = [];
    pool.forEach((ch, idx) => {
      const s = document.createElement("span");
      s.className = styles.letter;
      s.textContent = ch;
      s.dataset.char = ch;
      s.dataset.index = String(idx);
      container.appendChild(s);
      created.push(s);
    });
    allLettersRef.current = created;

    function layoutRow() {
      const width = window.innerWidth;
      const spacing = Math.min(42, Math.max(22, width / (created.length + 6)));
      const start = width / 2 - ((created.length - 1) * spacing) / 2;
      created.forEach((el, i) => {
        const x = start + i * spacing - width / 2;
        el.style.setProperty("--x", x.toFixed(1) + "px");
        el.classList.remove(styles.active);
      });
    }
    layoutRow();
    window.addEventListener("resize", layoutRow);

    let resetTimeout: any = null;

    function assembleWord(btn: HTMLButtonElement) {
      if (resetTimeout) clearTimeout(resetTimeout);
      const word = btn.dataset.word!.toUpperCase().split("");
      const btnRect = btn.getBoundingClientRect();
      const navRect = btn.parentElement!.getBoundingClientRect();
      const centerX = btnRect.left + btnRect.width / 2 - navRect.left;

      const spacing = 30;
      const startX = centerX - ((word.length - 1) * spacing) / 2;
      const used = new Set();

      word.forEach((char, idx) => {
        const targetFromNavLeft = startX + idx * spacing;
        const targetXViewport = navRect.left + targetFromNavLeft;
        const targetX = targetXViewport - window.innerWidth / 2;

        const el = created.find(
          (e) => e.dataset.char === char && !used.has(e.dataset.index)
        );
        if (el) {
          el.style.setProperty("--x", targetX.toFixed(1) + "px");
          el.classList.add(styles.active);
          used.add(el.dataset.index);
        }
      });

      created.forEach((el) => {
        if (!used.has(el.dataset.index)) el.classList.remove(styles.active);
      });
    }

    function resetLetters() {
      layoutRow();
    }

    document.querySelectorAll(`.${styles.navBtn}`).forEach((btn) => {
      btn.addEventListener("mouseenter", () => assembleWord(btn as HTMLButtonElement));
      btn.addEventListener("mouseleave", () => {
        resetTimeout = setTimeout(resetLetters, 160);
      });
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") resetLetters();
    });

    return () => {
      window.removeEventListener("resize", layoutRow);
    };
  }, []);

  return (
    <div className={styles.wrap}>
      <div className={styles.navOuter}>
        <nav aria-label="Main">
          {WORDS.map((w) => (
           <Link 
           key={w}
            to={w === "HOME" ? "/" : `/${w.toLowerCase()}`}
            className={styles.navBtn}
            data-word={w}>
              <i className="fa-solid fa-house"></i>
            </Link>
          ))}
        </nav>
      </div>

      <section className={styles.lettersStage}>
        <div className={styles.lettersTitle}>Hover the icons</div>
        <div className={styles.lettersContainer} ref={lettersContainerRef}></div>
      </section>

    
    </div>
  );
};

export default Nav;

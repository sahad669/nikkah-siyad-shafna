
import { useEffect, useState, useRef } from "react";

const weddingDate = new Date("2026-12-06T16:00:00+05:30").getTime();

function Countdown() {
  const calculate = () => {
    const distance = Math.max(0, weddingDate - Date.now());

    return {
      days: Math.floor(distance / (1000 * 60 * 60 * 24)),
      hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((distance / (1000 * 60)) % 60),
      seconds: Math.floor((distance / 1000) % 60),
      finished: distance === 0,
    };
  };

  const [time, setTime] = useState(calculate);

  useEffect(() => {
    const timer = setInterval(() => setTime(calculate()), 1000);
    return () => clearInterval(timer);
  }, []);

  if (time.finished) {
    return (
      <p className="countdown-finished">
        Alhamdulillah — today is the day!
      </p>
    );
  }

  return (
    <div className="countdown" aria-label="Countdown to the Nikkah">
      {Object.entries(time)
        .filter(([key]) => key !== "finished")
        .map(([unit, value]) => (
          <div className="time-card" key={unit}>
            <span className="time-number">
              {String(value).padStart(2, "0")}
            </span>
            <span className="time-label">{unit}</span>
          </div>
        ))}
    </div>
  );
}

function WelcomePage({ onOpen }) {
  return (
    <main className="welcome-page">
      <div className="welcome-image" />
      <div className="welcome-shade" />

      <div className="welcome-frame">
        <span className="eyebrow light">
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </span>

        <div className="tiny-line" />

        <p className="welcome-kicker">
          A beautiful beginning, by the will of Allah
        </p>

        <h1 className="welcome-names">
          Siyad <i>&</i> Shafna
        </h1>

        <p className="welcome-date">
          06 . 12 . 2026 <span>·</span> 4:00 PM
        </p>

        <button className="gold-button" onClick={onOpen}>
          Open your invitation <span>↗</span>
        </button>

        <p className="welcome-foot">
          With love, gratitude & duas
        </p>
      </div>

      <div className="scroll-note">
        <span /> A day to remember
      </div>
    </main>
  );
}

function DetailsPage({ onBack }) {
  return (
    <main className="details-page">
      <nav className="top-nav">
        <button className="wordmark" onClick={onBack}>
          S <span>&</span> S
        </button>

        <span className="nav-note">OUR NIKKAH · 2026</span>

        <button className="back-link" onClick={onBack}>
          ← Welcome
        </button>
      </nav>

      <section className="invitation-hero">
        <div className="invitation-copy">
          <span className="eyebrow">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </span>

          <div className="ornament">
            ✦ <span>✧</span> ✦
          </div>

          <p className="small-caps">SAVE THE DATE</p>

          <h1 className="couple-names">
            Siyad <i>&</i>
            <br />
            Shafna
          </h1>

          <p className="invitation-subtitle">
            Together with our families, we invite you
            <br className="desktop-break" />
            to share in the joy of our Nikkah.
          </p>

          <div className="verse">
            <p className="arabic-verse">وَخَلَقْنَاكُمْ أَزْوَاجًا</p>
            <p>“And We created you in pairs.”</p>
            <span>Qur’an · 78:8</span>
          </div>
        </div>

        <div className="invitation-photo-wrap">
          <img
            src="/images/nikah-invitation.webp"
            alt="Floral Islamic Nikkah invitation artwork"
            className="invitation-photo"
          />

          <span className="photo-caption">
            A promise made with duas
          </span>
        </div>
      </section>

      <section className="event-section">
        <div className="section-heading">
          <span className="small-caps">THE CELEBRATION</span>

          <h2>A day of love & barakah</h2>

          <p>
            We would be honoured to have you with us as we begin this new
            chapter.
          </p>
        </div>

        <div className="event-grid">
          <article className="event-card">
            <span className="event-icon">✧</span>
            <span className="small-caps">DATE & TIME</span>
            <h3>Sunday</h3>
            <p className="event-date">December 6th, 2026</p>
            <p>4:00 PM</p>
          </article>

          <article className="event-card venue-card">
            <span className="event-icon">⌖</span>
            <span className="small-caps">THE VENUE</span>
            <h3>Onapuda Juma Masjid</h3>
            <p>Kolathur</p>

            <a
              className="map-link"
              href="https://www.google.com/maps/search/?api=1&query=Onapuda+Juma+Masjid+Kolathur"
              target="_blank"
              rel="noreferrer"
            >
              Get directions ↗
            </a>
          </article>
        </div>
      </section>

      <section className="countdown-section">
        <p className="small-caps">THE COUNTDOWN BEGINS</p>
        <h2>Until our forever begins</h2>

        <Countdown />

        <p className="timezone-note">
          Countdown to 4:00 PM · India Standard Time
        </p>
      </section>

      <section className="dua-section">
        <img
          src="/images/couple-prayer.jpeg"
          alt="A couple sitting together in a warmly lit mosque"
        />

        <div className="dua-overlay">
          <span className="small-caps">
            A PRAYER FOR OUR BEGINNING
          </span>

          <h2>
            بارك الله لكما وبارك عليكما وجمع بينكما في خير
          </h2>

          <p>
            May Allah bless you, shower His blessings upon you,
            <br className="desktop-break" />
            and join you together in goodness. Aameen.
          </p>

          <span className="dua-flourish">
            With love & duas · Siyad and Shafna
          </span>
        </div>
      </section>

      <footer className="footer">
        <p className="footer-names">
          Siyad <i>&</i> Shafna
        </p>

        <p>06 · 12 · 2026</p>

        <span>
          Alhamdulillah for this beautiful beginning
        </span>
      </footer>
    </main>
  );
}

export default function App() {
  const [page, setPage] = useState("welcome");
  const audioRef = useRef(null);

  // Try playing music as soon as the website opens
  useEffect(() => {
    const audio = audioRef.current;

    if (audio) {
      audio.play().catch(() => {
        console.log("Browser requires user interaction to play music.");
      });
    }

    // If autoplay is blocked, start music on the first visitor interaction
    const startMusic = () => {
      if (audio && audio.paused) {
        audio.play().catch((error) => {
          console.log("Music playback failed:", error);
        });
      }
    };

    window.addEventListener("click", startMusic);
    window.addEventListener("touchstart", startMusic);

    return () => {
      window.removeEventListener("click", startMusic);
      window.removeEventListener("touchstart", startMusic);
    };
  }, []);

  return (
    <>
      <audio
        ref={audioRef}
        src="/music/nikah-music.mp3.mp3"
        loop
        preload="auto"
      />

      {page === "welcome" ? (
        <WelcomePage
          onOpen={() => {
            setPage("details");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        />
      ) : (
        <DetailsPage
          onBack={() => {
            setPage("welcome");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        />
      )}
    </>
  );
}

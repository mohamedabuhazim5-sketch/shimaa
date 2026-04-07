import { useEffect, useMemo, useState } from "react";
import "./App.css";

const DISPLAY_NAME = "شيماء";
const SITE_PASSWORD = "552005";
const ACQUAINTANCE_DATE = "2025-08-15T00:00:00";

function TypingText({ text, speed = 35, className = "" }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let index = 0;
    setDisplayed("");

    const interval = setInterval(() => {
      index += 1;
      setDisplayed(text.slice(0, index));
      if (index >= text.length) clearInterval(interval);
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return <p className={className}>{displayed}</p>;
}

export default function App() {
  const [enteredPassword, setEnteredPassword] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [error, setError] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedCard, setSelectedCard] = useState(null);
  const [showLoader, setShowLoader] = useState(true);
  const [counter, setCounter] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  const content = useMemo(
    () => ({
      heroName: DISPLAY_NAME,
      heroSub: "أنتِ أعظم اختياراتي، وعمري ما هاندَم إني اخترتكِ ♥️💍✨",
      heroText:
        "المكان ده معمول مخصوص ليكي يا شيماء... عشان أوصلّك كلام من قلبي بصدق، وأقولك إنك مش مجرد حد عدى في حياتي، إنتِ حاجة عظيمة حصلتلي، واختيار عمري اللي عمري ما ندمت عليه.",
      meetTitle: "من يوم ما عرفتك ❤️",
      meetDate: "15 / 8 / 2025",
      timerTitle: "من يوم ما دخلتي حياتي ❤️",
      timerText:
        "من اليوم ده وكل حاجة بقت مختلفة... بقى للحياة طعم، وبقى للقلب سبب حقيقي للفرحة، لأنك ببساطة بقيتي أجمل حاجة حصلتلي.",
      longMessage:
        "أنتِ أعظم اختياراتي، وعمري ما هاندَم إني اخترتكِ... ولو رجع بيا الزمن، هختارك ألف مرة، لأن قلبي اختارك بصدق، ولأنك تستاهلي حب كبير يليق بيكي. أنا بحبك أوي، وبشوف فيكي كل المعاني الحلوة اللي كنت بتمنى ألاقيها في شخص واحد.",
      cuteText:
        "رسالة مخصوص لشيماء... فيها حب كبير، وصدق أكبر، وكلام من القلب للقلب.",
      finalText:
        "ولو رجع بيا الزمن، هختارك ألف مرة من غير تردد... لأنك مش مجرد اختيار، إنتِ أجمل اختيار، وأحنّ قدر، وأغلى حد دخل قلبي. أنا بحبك أوي يا شيماء، وبتمنى دايمًا أشوفك في أحسن حال، لأنك تستاهلي أكتر من أي كلام، وأكتر من أي وصف... يا حتة مني 💗💍♥️✨",
    }),
    []
  );

  const memoryCards = useMemo(
    () => [
      {
        id: 1,
        title: "أول مرة",
        image: "/1.jpg",
        date: "البداية",
        text: "من أول مرة شوفتك فيها، حسّيت إنك مختلفة... وإن قلبي اختارك من أول لحظة.",
      },
      {
        id: 2,
        title: "ضحكتك",
        image: "/2.jpg",
        date: "أجمل تفصيلة",
        text: "ضحكتك فيها راحة غريبة... كأنها بتطمن قلبي من غير ما تتكلمي.",
      },
      {
        id: 3,
        title: "وجودك",
        image: "/3.jpg",
        date: "أحلى حاجة",
        text: "وجودك في حياتي خلّى لكل يوم طعم، ولكل لحظة معنى، ولكل إحساس اسم واحد... شيماء.",
      },
      {
        id: 4,
        title: "قلبي اختارك",
        image: "/4.jpg",
        date: "من غير تردد",
        text: "في ناس كتير بنقابلهم... لكن قليل جدًا اللي القلب بيختارهم من غير تردد، وإنتِ منهم.",
      },
      {
        id: 5,
        title: "عيونك",
        image: "/5.jpg",
        date: "نظرة واحدة",
        text: "نظرة واحدة منك كانت كفاية تغيّر حاجات كتير جوايا، وتخليني أحب الدنيا أكتر.",
      },
      {
        id: 6,
        title: "الونس",
        image: "/6.jpg",
        date: "راحة قلبي",
        text: "إنتِ الونس اللي بيملى القلب، والهدوء اللي بيخلّي كل حاجة تعدّي بشكل أهون.",
      },
      {
        id: 7,
        title: "الأمان",
        image: "/7.jpg",
        date: "مكاني المفضل",
        text: "الأمان مش مكان... الأمان إحساس، وأنا حسّيته معاكي إنتِ.",
      },
      {
        id: 8,
        title: "الاشتياق",
        image: "/8.jpg",
        date: "في الغياب",
        text: "حتى في الغياب، فضلتِ أقرب واحدة لقلبي، وأقرب ذكرى لروحي.",
      },
      {
        id: 9,
        title: "كل تفاصيلك",
        image: "/9.jpg",
        date: "من غير مبالغة",
        text: "فيكي تفاصيل كتير حلوة... وكل تفصيلة فيكي خلتني أحبك أكتر من اللي قبله.",
      },
      {
        id: 10,
        title: "أعظم اختيار",
        image: "/10.jpg",
        date: "قرار قلبي",
        text: "اختياري ليكي كان من أجمل القرارات اللي خدها قلبي، وعمري ما ندمت عليه.",
      },
      {
        id: 11,
        title: "ألف مرة",
        image: "/11.jpg",
        date: "لو الزمن رجع",
        text: "ولو رجع بيا الزمن، هختارك ألف مرة... لأنك كنتِ وما زلتي أجمل نصيب.",
      },
      {
        id: 12,
        title: "يا حتة مني",
        image: "/12.jpg",
        date: "من قلبي ليكي",
        text: "إنتِ مش شخص عادي في حياتي... إنتِ حتة مني، وقريبة لقلبي بشكل ما يتوصفش.",
      },
    ],
    []
  );

  const timelineItems = useMemo(
    () => [
      {
        title: "أول معرفة",
        date: "15 / 8 / 2025",
        text: "اليوم اللي بدأت فيه حكاية جميلة، وبدأ فيه القلب يلاقي حد يستحقه فعلًا.",
      },
      {
        title: "أول تعلق",
        date: "بعدها بشوية",
        text: "ابتديت أحس إنك مش شبه حد... وإن وجودك بيفرق، ويفرق جدًا.",
      },
      {
        title: "اليقين",
        date: "مع الوقت",
        text: "كل يوم كان بيأكدلي إن اختياري ليكي كان صح، وإنك أعظم اختيار دخل حياتي.",
      },
      {
        title: "دلوقتي",
        date: "النهارده",
        text: "أنا لسه عند نفس الإحساس... نفس الحب، ونفس الاقتناع إنك تستاهلي أكتر من أي كلام.",
      },
    ],
    []
  );

  const cuteFacts = useMemo(
    () => [
      { title: "اسم اللي في قلبي", value: DISPLAY_NAME },
      { title: "تاريخ الحكاية", value: "15 / 8 / 2025" },
      { title: "مكانك", value: "ثابت في قلبي" },
      { title: "مستوى الحب", value: "∞" },
    ],
    []
  );

  const reasons = useMemo(
    () => [
      "ضحكتك",
      "طيبتك",
      "حنانك",
      "قلبك",
      "وجودك",
      "تفاصيلك",
      "اهتمامك",
      "الأمان معاكي",
    ],
    []
  );

  const loveParagraphs = useMemo(
    () => [
      "أنتِ أعظم اختياراتي، وده مش كلام بيتقال وخلاص... ده إحساس ثابت جوايا، ومهما حصل عمري ما هاندَم إني اخترتك.",
      "ولو رجع بيا الزمن، هختارك ألف مرة، لأنك من الناس اللي القلب لما يعرفهم، يعرف إنه اختار صح فعلًا.",
      "أنا بحبك أوي يا شيماء، حب كبير وصادق، حب فيه راحة، وفيه امتنان، وفيه يقين إنك تستاهلي أكتر من أي كلام جميل ممكن يتقال.",
      "إنتِ تستاهلي أكتر من كده بكتير... تستاهلي حب يليق بيكي، واهتمام يطمنك، وكلام يفرح قلبك، لأنك فعلًا يا حتة مني 💗💍♥️✨",
    ],
    []
  );

  useEffect(() => {
    const timeout = setTimeout(() => setShowLoader(false), 2200);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const startDate = new Date(ACQUAINTANCE_DATE);

    const updateCounter = () => {
      const now = new Date().getTime();
      const start = startDate.getTime();
      const difference = now - start;

      if (difference <= 0) {
        setCounter({
          days: "00",
          hours: "00",
          minutes: "00",
          seconds: "00",
        });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor(
        (difference % (1000 * 60 * 60)) / (1000 * 60)
      );
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setCounter({
        days: String(days).padStart(2, "0"),
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
      });
    };

    updateCounter();
    const interval = setInterval(updateCounter, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!isUnlocked) return;

    const audio = document.getElementById("loveAudio");
    if (!audio) return;

    const playAudio = async () => {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    };

    playAudio();
  }, [isUnlocked]);

  const handleUnlock = async (e) => {
    e.preventDefault();

    if (enteredPassword === SITE_PASSWORD) {
      setIsUnlocked(true);
      setError("");

      setTimeout(async () => {
        const audio = document.getElementById("loveAudio");
        if (!audio) return;
        try {
          await audio.play();
          setIsPlaying(true);
        } catch {
          setIsPlaying(false);
        }
      }, 250);
    } else {
      setError(`الباسورد غلط يا ${DISPLAY_NAME} 🤍`);
    }
  };

  const toggleMusic = async () => {
    const audio = document.getElementById("loveAudio");
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  if (showLoader) {
    return (
      <div className="loader-page" dir="rtl">
        <div className="loader-stars" aria-hidden="true">
          <span>✦</span>
          <span>✦</span>
          <span>✦</span>
        </div>

        <div className="loader-circle"></div>

        <h1>جارِ تجهيز شيء مميز جدًا... مخصوص لـ {DISPLAY_NAME} 👑</h1>
        <p className="loader-subtitle">
          رسالة فيها حب كبير وكلام صادق متكتب مخصوص ليكي
        </p>
      </div>
    );
  }

  if (!isUnlocked) {
    return (
      <div className="password-page" dir="rtl">
        <audio id="loveAudio" loop preload="auto">
          <source src="/love.mp3" type="audio/mpeg" />
        </audio>

        <div className="bg-orb orb-1"></div>
        <div className="bg-orb orb-2"></div>
        <div className="bg-orb orb-3"></div>

        <div className="floating-hearts" aria-hidden="true">
          <span>✦</span>
          <span>❀</span>
          <span>✿</span>
          <span>✨</span>
          <span>❀</span>
          <span>✦</span>
        </div>

        <div className="password-card glass">
          <div className="password-top-image">
            <img src="/profile.jpg" alt={DISPLAY_NAME} />
            <div className="password-image-overlay"></div>
          </div>

          <div className="lock-icon">🔐</div>
          <div className="cute-badge">👑 رسالة خاصة جدًا لشيماء</div>

          <h1>اكتبي كلمة السر يا {DISPLAY_NAME}</h1>

          <p className="password-subtext">
            المكان ده معمول ليكي إنتِ وبس...
            عشان تشوفي قد إيه إنتِ غالية،
            وقد إيه وجودك كان وما زال من أجمل الحاجات اللي حصلت في حياتي.
          </p>

          <form onSubmit={handleUnlock} className="password-form">
            <input
              type="password"
              placeholder="اكتبي كلمة السر هنا"
              value={enteredPassword}
              onChange={(e) => setEnteredPassword(e.target.value)}
            />
            <button type="submit">افتحي الرسالة 👑</button>
          </form>

          {error && <div className="error-text">{error}</div>}
        </div>
      </div>
    );
  }

  return (
    <div className="page" dir="rtl">
      <audio id="loveAudio" loop preload="auto">
        <source src="/love.mp3" type="audio/mpeg" />
      </audio>

      <div className="bg-orb orb-1"></div>
      <div className="bg-orb orb-2"></div>
      <div className="bg-orb orb-3"></div>

      <div className="floating-hearts" aria-hidden="true">
        <span>✦</span>
        <span>❀</span>
        <span>✿</span>
        <span>✨</span>
        <span>❀</span>
        <span>✦</span>
        <span>✿</span>
        <span>✨</span>
      </div>

      <main className="container">
        <section className="opening-note glass">
          <span className="opening-note-badge">✨ أول ما تفتحي</span>
          <h2>أهلًا يا شيماء...</h2>
          <p>
            قبل أي كلام، حبيت يكون أول إحساس يوصلك هنا هو الحب والصدق...
            لأنك فعلًا تستاهلي كل كلمة حلوة، وكل إحساس صادق، وكل حاجة جميلة.
          </p>
        </section>

        <section className="hero-banner glass">
          <div className="hero-banner-text">
            <span className="small-badge">👑 رسالة متكتبة بكل الحب ليكي</span>

            <h1>
              {content.heroName}
              <span>{content.heroSub}</span>
            </h1>

            <TypingText text={content.cuteText} className="typing-line" />
            <p>{content.heroText}</p>

            <div className="top-actions">
              <button className="btn btn-primary" onClick={toggleMusic}>
                {isPlaying ? "إيقاف الأغنية" : "تشغيل الأغنية"}
              </button>

              <button
                className="btn btn-secondary"
                onClick={() =>
                  document
                    .getElementById("counterSection")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                كمّلي للنهاية
              </button>
            </div>
          </div>

          <div className="hero-banner-image">
            <img src="/profile.jpg" alt={DISPLAY_NAME} />
            <div className="hero-banner-overlay"></div>
          </div>
        </section>

        <section className="stats-grid">
          <div className="stat-card glass">
            <strong>{counter.days}</strong>
            <span>يوم من الحكاية</span>
          </div>

          <div className="stat-card glass cute-counter-card">
            <div className="pulse-ring"></div>
            <strong>{counter.hours}</strong>
            <span>ساعة حب</span>
          </div>

          <div className="stat-card glass">
            <strong>{memoryCards.length}</strong>
            <span>ذكرى</span>
          </div>

          <div className="stat-card glass">
            <strong>∞</strong>
            <span>حب</span>
          </div>
        </section>

        <section className="cute-facts-grid">
          {cuteFacts.map((item, index) => (
            <div className="cute-fact-card glass" key={index}>
              <h4>{item.title}</h4>
              <strong>{item.value}</strong>
            </div>
          ))}
        </section>

        <section className="full-cover-section glass">
          <div className="full-cover-image">
            <img src="/profile.jpg" alt={DISPLAY_NAME} />
            <div className="full-cover-overlay"></div>
          </div>

          <div className="full-cover-content">
            <div className="scene-pill">{content.meetTitle}</div>
            <div className="scene-date">{content.meetDate}</div>
            <h2>{content.heroName}</h2>
            <h3>{content.heroSub}</h3>
            <p>{content.heroText}</p>
          </div>
        </section>

        <section className="huge-counter-section glass" id="counterSection">
          <span className="small-badge">⏳ عداد القلب</span>
          <h2>{content.timerTitle}</h2>
          <p>{content.timerText}</p>

          <div className="huge-counter-grid">
            <div className="huge-counter-box animated-counter">
              <strong>{counter.days}</strong>
              <span>يوم</span>
            </div>
            <div className="huge-counter-box animated-counter">
              <strong>{counter.hours}</strong>
              <span>ساعة</span>
            </div>
            <div className="huge-counter-box animated-counter">
              <strong>{counter.minutes}</strong>
              <span>دقيقة</span>
            </div>
            <div className="huge-counter-box animated-counter">
              <strong>{counter.seconds}</strong>
              <span>ثانية</span>
            </div>
          </div>

          <div className="music-mini-bar giant-music-bar">
            <div className="music-mini-left">
              <div className={`disc ${isPlaying ? "spin" : ""}`}>🎵</div>
              <div>
                <strong>أغنيتنا</strong>
                <small>هتشتغل لو المتصفح سمح</small>
              </div>
            </div>

            <button className="mini-play-btn" onClick={toggleMusic}>
              {isPlaying ? "Pause" : "Play"}
            </button>
          </div>
        </section>

        <section className="wide-message glass">
          <span className="small-badge">💌 كلام من قلبي</span>
          <h2>الكلام اللي لازم توصليله</h2>
          <p>{content.longMessage}</p>
        </section>

        <section className="extra-love-section">
          {loveParagraphs.map((paragraph, index) => (
            <div className="extra-love-card glass" key={index}>
              <h3>رسالة {index + 1}</h3>
              <p>{paragraph}</p>
            </div>
          ))}
        </section>

        <section className="love-columns">
          <div className="love-column-card glass">
            <h3>حاجات بحبها فيكي</h3>
            <ul>
              {reasons.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="love-column-card glass">
            <h3>أنا لما بفتكرك</h3>
            <ul>
              <li>ببتسم لوحدي</li>
              <li>بفتكر قد إيه إنتِ مميزة</li>
              <li>بحس براحة غريبة</li>
              <li>بفتكر إنك أعظم اختيار</li>
              <li>بشتاق لتفاصيلك</li>
              <li>وبتأكد إني بحبك أوي</li>
            </ul>
          </div>
        </section>

        <section className="timeline-section glass">
          <div className="section-head">
            <div>
              <h3>Timeline الحكاية</h3>
              <p>حكاية بدأت من القلب ولسه مكملة جواه</p>
            </div>
          </div>

          <div className="timeline-list">
            {timelineItems.map((item, index) => (
              <div className="timeline-item" key={index}>
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <small>{item.date}</small>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="reels-section glass">
          <div className="section-head slider-head">
            <div>
              <h3>12 صورة... وورا كل واحدة إحساس</h3>
              <p>كل صورة شايلة معنى، وكل معنى مربوط باسم شيماء</p>
            </div>

            <div className="slider-buttons">
              <button
                className="slider-btn"
                onClick={() => {
                  const slider = document.getElementById("cardsSlider");
                  slider?.scrollBy({ left: 360, behavior: "smooth" });
                }}
              >
                ←
              </button>
              <button
                className="slider-btn"
                onClick={() => {
                  const slider = document.getElementById("cardsSlider");
                  slider?.scrollBy({ left: -360, behavior: "smooth" });
                }}
              >
                →
              </button>
            </div>
          </div>

          <div className="cards-slider" id="cardsSlider">
            {memoryCards.map((card, index) => (
              <button
                key={card.id}
                className="animated-text-card"
                onClick={() => setSelectedCard(card)}
                style={{ animationDelay: `${index * 0.06}s` }}
              >
                <div className="animated-card-image">
                  <img src={card.image} alt={card.title} />
                </div>

                <div className="animated-card-body">
                  <small>{card.date}</small>
                  <h4>{card.title}</h4>
                  <p>{card.text}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="big-quotes-section glass">
          <div className="quote-box">
            “أنتِ أعظم اختياراتي... وعمري ما هاندَم إني اخترتكِ”
          </div>
          <div className="quote-box">
            “ولو رجع بيا الزمن... هختارك ألف مرة من غير تردد ❤️”
          </div>
          <div className="quote-box">
            “بحبك أوي... لأنك تستاهلي أكتر من أي كلام جميل 💗”
          </div>
          <div className="quote-box">“يا حتة مني... يا أجمل ما في قلبي ♥️✨”</div>
        </section>

        <section className="gallery-grid-section glass">
          <div className="section-head">
            <div>
              <h3>جاليري {DISPLAY_NAME}</h3>
              <p>الصور بشكل أكبر وأوضح وأفخم</p>
            </div>
          </div>

          <div className="big-gallery-grid">
            {memoryCards.map((item) => (
              <button
                key={item.id}
                className="big-gallery-card"
                onClick={() => setSelectedCard(item)}
              >
                <img src={item.image} alt={item.title} />
                <div className="big-gallery-overlay">
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="extra-love-section">
          <div className="extra-love-card glass">
            <h3>بحبك</h3>
            <p>
              بحبك حب صادق وكبير، حب فيه يقين إنك من أجمل الناس اللي قابلتهم
              في حياتي.
            </p>
          </div>
          <div className="extra-love-card glass">
            <h3>اختياري ليكي</h3>
            <p>
              اختياري ليكي كان أجمل قرار، وعمري أبدًا ما هاندَم عليه مهما حصل.
            </p>
          </div>
          <div className="extra-love-card glass">
            <h3>وتستاهلي أكتر</h3>
            <p>
              تستاهلي أكتر من أي كلام، وأكتر من أي هدية، وأكتر من أي وصف...
              لأنك فعلًا غالية أوي.
            </p>
          </div>
        </section>

        <section className="final-cute-section glass">
          <span className="small-badge">🤍 كلمة أخيرة</span>
          <h2>وفي الآخر…</h2>
          <p>{content.finalText}</p>

          <div className="final-promise">
            <p>
              كل اللي حبيت أوصلهولك هنا إنك شخص عظيم جدًا في قلبي،
              وإن مكانك كبير،
              وإن اختياري ليكي كان من أجمل الحاجات اللي حصلتلي،
              وهفضل شايفك دايمًا بالشكل اللي يليق بيكي...
              أجمل اختيار، وأحنّ قلب، وأغلى حتة في روحي.
            </p>
          </div>
        </section>

        <button
          className="back-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          ↑
        </button>
      </main>

      {selectedCard && (
        <div className="modal" onClick={() => setSelectedCard(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedCard(null)}>
              ×
            </button>

            <div className="modal-image">
              <img src={selectedCard.image} alt={selectedCard.title} />
            </div>

            <div className="modal-content">
              <span className="modal-chip">💌 ذكرى مختارة</span>
              <small>{selectedCard.date || "ذكرى جميلة"}</small>
              <h3>{selectedCard.title}</h3>
              <p>{selectedCard.text}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
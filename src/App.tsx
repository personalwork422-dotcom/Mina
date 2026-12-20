import { useEffect, useRef, useState } from "react";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, ShieldCheck, ScanEye, Monitor,
  Camera, LockKeyhole, ChartNoAxesCombined, BookOpen, CalendarDays,
  LayoutDashboard, GraduationCap, Check, Menu, X,
  Play, Sparkles, MoveUpRight
} from "lucide-react";

type Language = "en" | "ar";
type Copy = {
  nav: string[]; eyebrow: string; heroLine1: string; heroLine2: string; heroDesc: string;
  heroPrimary: string; heroSecondary: string; proof: string; problemLabel: string;
  problemTitle: string; problemDesc: string; solutionLabel: string; solutionTitle: string;
  solutionDesc: string; featureLabel: string; featureTitle: string; featureDesc: string;
  courseLabel: string; courseTitle: string; courseDesc: string; secureLabel: string;
  secureTitle: string; secureDesc: string; lockTitle: string; lockDesc: string;
  shotTitle: string; shotDesc: string; cameraTitle: string; cameraDesc: string;
  investmentLabel: string; investmentTitle: string; investmentDesc: string;
  videoLabel: string; videoTitle: string; videoDesc: string; ctaTitle: string;
  ctaDesc: string; ctaButton: string; footer: string; booking: string;
};
const copy: Record<Language, Copy> = {
  en: {
    nav: ["The opportunity", "The platform", "Secure exams", "Investment"],
    eyebrow: "A PRIVATE DIGITAL EXPERIENCE PROPOSAL",
    heroLine1: "More time",
    heroLine2: "for teaching.",
    heroDesc: "A dedicated digital home for your SAT & ACT Math students — from the first enquiry to measurable progress.",
    heroPrimary: "Explore the concept", heroSecondary: "View the platform",
    proof: "BUILT AROUND THE WAY YOU TEACH",
    problemLabel: "01 / THE OPPORTUNITY", problemTitle: "Your teaching deserves a better system.",
    problemDesc: "Course questions, group availability, bookings, homework and results shouldn't live across scattered chats and spreadsheets. Give every student one clear place to start — and give yourself a clearer view of the whole operation.",
    solutionLabel: "02 / THE EXPERIENCE", solutionTitle: "One connected journey.", solutionDesc: "A considered experience that makes it easier for students to discover, join, learn and improve — while keeping you in control.",
    featureLabel: "WHAT THE PLATFORM INCLUDES", featureTitle: "Everything has its place.",
    featureDesc: "A connected set of tools designed around real teaching workflows, not another generic dashboard.",
    courseLabel: "03 / LEARNING PATHS", courseTitle: "Clear paths. Better preparation.", courseDesc: "Each programme gets its own focused space, with the right information and resources for the student.",
    secureLabel: "04 / EXAM INTEGRITY", secureTitle: "A more focused mock-exam environment.", secureDesc: "A layered approach to exam integrity — combining focus controls, capture restrictions and consent-based camera review.",
    lockTitle: "Focus mode", lockDesc: "Full-screen exam flow with focus-loss and tab-switch warnings on supported browsers.",
    shotTitle: "Capture restrictions", shotDesc: "Restrict supported capture methods inside the exam experience. Operating-system capture cannot be universally blocked.",
    cameraTitle: "AI camera review", cameraDesc: "An opt-in camera check can flag a possible phone for teacher review — never an automatic accusation.",
    investmentLabel: "THE PROJECT", investmentTitle: "A complete digital teaching platform.", investmentDesc: "One-time project investment for the proposed scope shown here.",
    videoLabel: "A CLOSER LOOK", videoTitle: "See the exam experience in motion.", videoDesc: "The secure-exam walkthrough is ready for your MP4. Add your finished video at public/videos/secure-exam-demo.mp4 to activate playback.",
    ctaTitle: "Let's make teaching feel simpler.", ctaDesc: "A short conversation is all it takes to review the concept, priorities and next steps.",
    ctaButton: "Discuss the proposal", footer: "A PRIVATE CONCEPT · PREPARED FOR MINA NAGY", booking: "SAT & ACT MATH"
  },
  ar: {
    nav: ["الفكرة", "المنصة", "الامتحانات الآمنة", "التكلفة"],
    eyebrow: "تصوّر خاص لتجربة تعليمية رقمية",
    heroLine1: "وقت أكثر",
    heroLine2: "للتدريس.",
    heroDesc: "منصة رقمية متكاملة لطلاب SAT وACT Math — من أول استفسار وحتى متابعة التقدم.",
    heroPrimary: "استكشف الفكرة", heroSecondary: "اكتشف المنصة",
    proof: "مصممة حول طريقة تدريسك",
    problemLabel: "01 / الفرصة", problemTitle: "طريقة تدريسك تستحق نظامًا أفضل.",
    problemDesc: "تفاصيل الكورسات والمواعيد والحجوزات والواجبات والنتائج لا يجب أن تظل موزعة بين المحادثات والجداول. امنح كل طالب مكانًا واضحًا يبدأ منه، وامنح نفسك رؤية أوضح لكل شيء.",
    solutionLabel: "02 / التجربة", solutionTitle: "رحلة واحدة مترابطة.", solutionDesc: "تجربة تساعد الطلاب على اكتشاف الكورسات والانضمام والتعلم والتطور، مع احتفاظك بالتحكم الكامل.",
    featureLabel: "ماذا تتضمن المنصة", featureTitle: "لكل شيء مكانه.", featureDesc: "مجموعة أدوات مترابطة مصممة حول احتياجات التدريس الفعلية، وليست لوحة تحكم تقليدية.",
    courseLabel: "03 / المسارات التعليمية", courseTitle: "مسارات واضحة. استعداد أفضل.", courseDesc: "لكل برنامج مساحة مستقلة تضم المعلومات والموارد المناسبة للطالب.",
    secureLabel: "04 / نزاهة الامتحانات", secureTitle: "بيئة أكثر تركيزًا للامتحانات التجريبية.", secureDesc: "منظومة متعددة الطبقات تجمع أدوات التركيز وقيود التصوير ومراجعة الكاميرا بموافقة الطالب.",
    lockTitle: "وضع التركيز", lockDesc: "تجربة ملء الشاشة مع تنبيهات عند فقدان التركيز أو محاولة تغيير التبويب على المتصفحات المدعومة.",
    shotTitle: "قيود التقاط الشاشة", shotDesc: "تقييد وسائل الالتقاط المدعومة داخل تجربة الامتحان. لا يمكن منع كل وسائل التصوير على مستوى نظام التشغيل.",
    cameraTitle: "مراجعة الكاميرا بالذكاء الاصطناعي", cameraDesc: "فحص اختياري بالكاميرا يرصد هاتفًا محتملًا لمراجعة المدرس، دون اتهام تلقائي.",
    investmentLabel: "المشروع", investmentTitle: "منصة تعليمية رقمية متكاملة.", investmentDesc: "تكلفة تنفيذ لمرة واحدة حسب نطاق العمل المقترح الموضح هنا.",
    videoLabel: "نظرة أقرب", videoTitle: "شاهد تجربة الامتحان أثناء العمل.", videoDesc: "أضف ملف الفيديو بصيغة MP4 إلى public/videos/secure-exam-demo.mp4 لتفعيل تشغيل العرض التوضيحي.",
    ctaTitle: "لنجعل التدريس أبسط.", ctaDesc: "مكالمة قصيرة لمراجعة الفكرة والأولويات والخطوات التالية.",
    ctaButton: "ناقش المقترح", footer: "تصوّر خاص · مُعدّ لمستر مينا ناجي", booking: "SAT & ACT MATH"
  }
};

const SECURE_EXAM_VIDEO_SRC = "/videos/secure-exam-demo.mp4";
const SECURE_EXAM_POSTER = "/assets/secure-exam-poster.svg";
const WHATSAPP_URL = "https://wa.me/201129022291?text=Hello%2C%20I%27d%20like%20to%20discuss%20the%20proposed%20SAT%20%26%20ACT%20Mathematics%20platform.";

const features = [
  { icon: BookOpen, n: "01", title: "Course & lesson library", desc: "Organised SAT Math, ACT Math and Foundation programmes with recorded lessons, PDFs and resources." },
  { icon: GraduationCap, n: "02", title: "Student dashboard", desc: "A personal space for each student: lessons, homework, scores, feedback and progress." },
  { icon: CalendarDays, n: "03", title: "Bookings & enrolment", desc: "Course pages, group schedules, available seats and a clear enrolment journey." },
  { icon: LayoutDashboard, n: "04", title: "Teacher control centre", desc: "Manage students, groups, permissions, submissions, attendance and learning content." },
  { icon: ChartNoAxesCombined, n: "05", title: "Practice & performance", desc: "Question practice, mock exams, score history and useful performance insights." },
  { icon: Sparkles, n: "06", title: "AI learning assistant", desc: "AI-assisted explanations, study support and original SAT-style question generation." }
];

function App() {
  const [language, setLanguage] = useState<Language>("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const [examStarted, setExamStarted] = useState(false);
  const [cameraOn, setCameraOn] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const t = copy[language];
  const isArabic = language === "ar";

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
  }, [language, isArabic]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <main className={isArabic ? "site arabic" : "site"}>
      <header className="header">
        <a className="brand" href="#top" aria-label="Mina Nagy home">
          <span className="brand-mark">MN</span><span className="brand-name">MINA NAGY<span> / {t.booking}</span></span>
        </a>
        <nav className={menuOpen ? "nav open" : "nav"} aria-label="Main navigation">
          {t.nav.map((item, i) => <button key={item} onClick={() => scrollTo(["opportunity", "platform", "security", "investment"][i])}>{item}</button>)}
        </nav>
        <div className="header-actions">
          <button className="language" onClick={() => setLanguage(isArabic ? "en" : "ar")}>{isArabic ? "ENGLISH" : "العربية"}</button>
          <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
          <button className="header-cta" onClick={() => scrollTo("contact")}>LET'S TALK <ArrowUpRight size={15} /></button>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" />{t.eyebrow}</div>
            <h1>{t.heroLine1}<br /><em>{t.heroLine2}</em></h1>
            <p>{t.heroDesc}</p>
            <div className="hero-buttons">
              <button className="button-primary" onClick={() => scrollTo("opportunity")}>{t.heroPrimary}<ArrowDownRight size={17} /></button>
              <button className="button-text" onClick={() => scrollTo("platform")}>{t.heroSecondary}<ArrowRight size={16} /></button>
            </div>
            <div className="hero-foot"><span className="tiny-line" />{t.proof}</div>
          </div>
          <div className="hero-visual" aria-label="Illustration of the student learning platform">
            <div className="visual-top"><span>STUDENT OVERVIEW</span><span className="live-dot">● LIVE CONCEPT</span></div>
            <div className="visual-welcome"><div><span className="visual-kicker">YOUR LEARNING SPACE</span><h3>Good morning,<br /><i>Student.</i></h3></div><div className="avatar">S</div></div>
            <div className="progress-card"><div className="progress-heading"><span>YOUR SAT MATH JOURNEY</span><b>68%</b></div><div className="progress-track"><span /></div><div className="progress-meta"><span>12 lessons completed</span><span>6 remaining</span></div></div>
            <div className="visual-cards"><div className="mini-card"><span className="mini-icon"><BookOpen size={17} /></span><b>Next lesson</b><strong>Advanced Algebra</strong><small>Today · 06:00 PM</small></div><div className="mini-card dark-mini"><span className="mini-icon"><ChartNoAxesCombined size={17} /></span><b>Latest score</b><strong>720 <small>/ 800</small></strong><small>Math practice test</small></div></div>
            <div className="visual-caption"><span>01</span> A MORE PERSONAL STUDENT EXPERIENCE <ArrowUpRight size={14} /></div>
          </div>
        </div>
        <div className="hero-bottom"><span>CAIRO, EGYPT</span><span>EDUCATION / DIGITAL EXPERIENCE / 2026</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="opportunity section-pad" id="opportunity">
        <div className="section-meta"><span>{t.problemLabel}</span><span>THE WHY</span></div>
        <div className="opportunity-layout">
          <h2>{t.problemTitle}</h2>
          <div className="opportunity-copy"><p>{t.problemDesc}</p><div className="pain-points"><div><span>01</span> Repeated questions in private messages</div><div><span>02</span> Manual follow-up across student groups</div><div><span>03</span> No single view of progress and performance</div></div></div>
        </div>
        <div className="quote-band"><span>THE SHIFT</span><p>From scattered conversations<br /><i>to one connected experience.</i></p><ArrowUpRight size={28} /></div>
      </section>

      <section className="platform section-pad" id="platform">
        <div className="section-meta"><span>{t.solutionLabel}</span><span>THE PLATFORM</span></div>
        <div className="section-heading"><h2>{t.solutionTitle}</h2><p>{t.solutionDesc}</p></div>
        <div className="feature-intro"><div><span className="overline">{t.featureLabel}</span><h3>{t.featureTitle}</h3></div><p>{t.featureDesc}</p></div>
        <div className="feature-grid">
          {features.map(({ icon: Icon, n, title, desc }) => <article className="feature-card" key={n}><div className="feature-card-top"><span>{n}</span><Icon size={22} strokeWidth={1.5} /></div><h4>{title}</h4><p>{desc}</p><span className="feature-arrow"><ArrowUpRight size={17} /></span></article>)}
        </div>
      </section>

      <section className="courses section-pad">
        <div className="section-meta"><span>{t.courseLabel}</span><span>PROGRAMMES</span></div>
        <div className="course-layout"><div><h2>{t.courseTitle}</h2><p>{t.courseDesc}</p></div><div className="course-list">
          {[["01","SAT Math","ALGEBRA · ADVANCED MATH · DATA · GEOMETRY"],["02","ACT Math","NUMBER · ALGEBRA · FUNCTIONS · GEOMETRY"],["03","Math Foundation","CORE SKILLS · CONCEPTS · CONFIDENCE"]].map(([n,name,detail]) => <div className="course-row" key={n}><span>{n}</span><div><h3>{name}</h3><small>{detail}</small></div><MoveUpRight size={19} /></div>)}
        </div></div>
      </section>

      <section className="security section-pad" id="security">
        <div className="security-heading"><div><div className="section-meta light"><span>{t.secureLabel}</span><span>EXAM INTEGRITY</span></div><h2>{t.secureTitle}</h2><p>{t.secureDesc}</p></div><div className="security-stamp"><ShieldCheck size={28} /><span>DESIGNED FOR<br />FOCUSED TESTING</span></div></div>
        <div className="exam-demo">
          <div className="exam-sidebar"><div className="exam-logo">MN <span>EXAM SPACE</span></div><div className="exam-side-label">MOCK EXAM / 01</div><div className="exam-progress"><span>QUESTION</span><b>08 <small>/ 44</small></b><div><i /></div></div><div className="exam-sidebar-foot"><ShieldCheck size={16} /> SECURE SESSION</div></div>
          <div className="exam-main"><div className="exam-topline"><span> SAT MATH · PRACTICE TEST</span><span className={examStarted ? "exam-status active" : "exam-status"}><i />{examStarted ? "FOCUS MODE ACTIVE" : "SESSION PREVIEW"}</span></div>
            <div className="exam-question"><span className="question-type">ADVANCED MATH</span><h3>If 3x + 7 = 28, what is the value of x?</h3><div className="answer-options">{["A. 5","B. 7","C. 9","D. 11"].map((answer,i)=><div className={i===1?"answer-option selected":"answer-option"} key={answer}><span>{String.fromCharCode(65+i)}</span>{answer.slice(3)}{i===1 && <Check size={15} />}</div>)}</div></div>
            <div className="exam-footer"><span>QUESTION 08 OF 44</span><button onClick={() => setExamStarted(!examStarted)}>{examStarted ? "END FOCUS PREVIEW" : "START FOCUS PREVIEW"} <ArrowRight size={14} /></button></div>
          </div>
          <div className="exam-inspector"><div className="inspector-title">SESSION MONITOR <span>●</span></div><div className="monitor-item"><span className="monitor-icon"><Monitor size={16} /></span><div><b>Screen focus</b><small>{examStarted ? "Full-screen preview active" : "Ready to activate"}</small></div><i className={examStarted ? "state-on" : ""} /></div><div className="monitor-item"><span className="monitor-icon"><LockKeyhole size={16} /></span><div><b>Capture controls</b><small>Supported methods only</small></div><i className="state-on" /></div><div className="monitor-item"><span className="monitor-icon"><Camera size={16} /></span><div><b>Camera review</b><small>{cameraOn ? "Permission preview enabled" : "Off until consent"}</small></div><button className="camera-toggle" onClick={() => setCameraOn(!cameraOn)}>{cameraOn ? "ON" : "OFF"}</button></div><div className="inspector-note"><ShieldCheck size={14} /> Flags are reviewed by the teacher. No automatic penalties.</div></div>
        </div>
        <div className="security-features">
          <article><div><Monitor size={20} /><span>01 / FOCUS</span></div><h3>{t.lockTitle}</h3><p>{t.lockDesc}</p></article>
          <article><div><LockKeyhole size={20} /><span>02 / SCREEN CAPTURE</span></div><h3>{t.shotTitle}</h3><p>{t.shotDesc}</p></article>
          <article><div><ScanEye size={20} /><span>03 / CAMERA AI</span></div><h3>{t.cameraTitle}</h3><p>{t.cameraDesc}</p></article>
        </div>
        <p className="privacy-note">Privacy by design: camera checks are optional and require explicit student consent. Detection can be imperfect; every flag is for human review. Browser-based focus controls and capture restrictions cannot guarantee device-wide lockdown.</p>
      </section>

      <section className="investment section-pad" id="investment">
        <div className="section-meta"><span>{t.investmentLabel}</span><span>PROJECT INVESTMENT</span></div>
        <div className="investment-layout"><div><span className="overline">A COMPLETE DIGITAL EXPERIENCE</span><h2>{t.investmentTitle}</h2><p>{t.investmentDesc}</p></div><div className="price-card"><span>ONE-TIME PROJECT FEE</span><div><small>EGP</small>45,000</div><p>Proposed scope · Custom design & development</p><span className="price-rule" /><span className="price-foot"><Check size={15} /> Designed around your teaching workflow</span></div></div>
      </section>

      <section className="walkthrough section-pad">
        <div className="section-meta"><span>{t.videoLabel}</span><span>PRODUCT WALKTHROUGH</span></div>
        <div className="walkthrough-layout"><div><h2>{t.videoTitle}</h2><p>{t.videoDesc}</p><div className="video-status"><span className="status-dot" /> {videoReady ? "VIDEO READY · MP4 PLAYBACK ENABLED" : "VIDEO SLOT READY · MP4 SOURCE CONFIGURED"}</div></div><div className="video-placeholder"><div className="video-frame"><video ref={videoRef} className="walkthrough-video" src={SECURE_EXAM_VIDEO_SRC} poster={SECURE_EXAM_POSTER} preload="metadata" playsInline controls={videoReady} onCanPlay={() => setVideoReady(true)} onError={() => setVideoReady(false)} aria-label="Secure exam experience walkthrough" />{!videoReady && <div className="video-poster"><img src={SECURE_EXAM_POSTER} alt="Secure exam walkthrough poster" /><span className="video-poster-label">SECURE EXAM / PRODUCT FILM</span></div>}</div><div className="video-caption"><span>SECURE EXAM WALKTHROUGH</span><span>16:9 / MP4</span></div><button className="video-play video-play-button" type="button" disabled={!videoReady} onClick={() => { void videoRef.current?.play(); }}><Play size={15} fill="currentColor" /> {videoReady ? "PLAY VIDEO" : "ADD MP4 TO ENABLE PLAYBACK"}</button></div></div>
      </section>

      <section className="contact" id="contact"><div className="contact-inner"><span className="overline">THE NEXT STEP</span><h2>{t.ctaTitle}</h2><p>{t.ctaDesc}</p><a className="contact-button" href={WHATSAPP_URL} target="_blank" rel="noreferrer">{t.ctaButton}<ArrowUpRight size={18} /></a><div className="contact-orbit orbit-one" /><div className="contact-orbit orbit-two" /></div></section>
      <footer className="footer"><a className="brand" href="#top"><span className="brand-mark">MN</span><span className="brand-name">MINA NAGY<span> / {t.booking}</span></span></a><span>{t.footer}</span><span>© 2026</span></footer>
    </main>
  );
}
export default App;

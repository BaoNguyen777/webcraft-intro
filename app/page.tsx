"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Lenis from "lenis";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Check, CheckCircle2, ChevronDown,
  Code2, Compass, Layers3, Menu, MousePointer2, Palette, PenTool,
  ShoppingBag, Sparkles, X, Zap
} from "lucide-react";

const projects = [
  {
    number: "01",
    name: "NÀNG",
    type: "Fashion / E-commerce",
    description: "Một không gian mua sắm nữ tính, hiện đại và giàu cảm xúc.",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=85",
    className: "project-peach",
    tag: "Storefront"
  },
  {
    number: "02",
    name: "MAISON ATELIER",
    type: "Creative / Portfolio",
    description: "Kể câu chuyện thương hiệu bằng bố cục biên tập và hình ảnh.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
    className: "project-lilac",
    tag: "Brand site"
  },
  {
    number: "03",
    name: "VERDE RETREAT",
    type: "Hospitality / Booking",
    description: "Đưa cảm giác nghỉ dưỡng vào từng điểm chạm trực tuyến.",
    image: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1200&q=85",
    className: "project-green",
    tag: "Hospitality"
  }
];

const services = [
  { number: "01", icon: Palette, title: "Website theo yêu cầu", text: "Thiết kế riêng từ chiến lược, bố cục đến từng chi tiết giao diện. Không rập khuôn, không đại trà." },
  { number: "02", icon: ShoppingBag, title: "Cửa hàng trực tuyến", text: "Trưng bày sản phẩm, giỏ hàng, đặt hàng và trải nghiệm mua sắm tối ưu trên mọi thiết bị." },
  { number: "03", icon: Compass, title: "Portfolio & thương hiệu", text: "Biến năng lực, dự án và câu chuyện của bạn thành một dấu ấn trực tuyến đáng nhớ." },
  { number: "04", icon: Layers3, title: "Landing page", text: "Tập trung vào một mục tiêu rõ ràng: giới thiệu, thu lead, ra mắt sản phẩm hoặc chiến dịch." }
];

const steps = [
  ["01", "Lắng nghe", "Tìm hiểu mô hình, khách hàng và điều bạn muốn website làm được."],
  ["02", "Định hình", "Thống nhất phong cách, cấu trúc, nội dung và phạm vi triển khai."],
  ["03", "Thiết kế & phát triển", "Biến bản thiết kế thành trải nghiệm thực tế, responsive và tối ưu."],
  ["04", "Bàn giao & đồng hành", "Kiểm thử, hướng dẫn sử dụng và hỗ trợ sau khi website hoạt động."]
];

const faqs = [
  ["Tôi chưa có ý tưởng thiết kế thì sao?", "Không sao. WebCraft sẽ trao đổi về sản phẩm, khách hàng và phong cách thương hiệu để đề xuất hướng thiết kế phù hợp."],
  ["Website có hiển thị tốt trên điện thoại không?", "Có. Thiết kế được xây dựng theo hướng responsive, ưu tiên trải nghiệm trên điện thoại, máy tính bảng và desktop."],
  ["Tôi có thể tự cập nhật sản phẩm không?", "Có thể. Tùy phạm vi dự án, WebCraft sẽ tư vấn khu vực quản lý nội dung hoặc phương án cập nhật phù hợp với cách vận hành của bạn."],
  ["Thời gian và chi phí thực hiện thế nào?", "Thời gian và báo giá phụ thuộc vào số trang, tính năng, nội dung và độ phức tạp. Bạn có thể gửi yêu cầu để nhận đề xuất cụ thể trước khi bắt đầu."]
];

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [form, setForm] = useState({ name: "", contact: "", business: "", need: "Website cửa hàng / bán hàng", message: "" });
  const [sent, setSent] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.85, touchMultiplier: 1.4 });
    let frame = 0;
    const raf = (time: number) => { lenis.raf(time); frame = requestAnimationFrame(raf); };
    frame = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(frame); lenis.destroy(); };
  }, [reduce]);

  const submitLead = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = [
      "YÊU CẦU TƯ VẤN WEBSITE — WEBCRAFT",
      "Họ tên: " + form.name,
      "Liên hệ: " + form.contact,
      "Mô hình: " + form.business,
      "Nhu cầu: " + form.need,
      "Mô tả: " + (form.message || "Chưa có")
    ].join("\n");
    const messenger = process.env.NEXT_PUBLIC_MESSENGER_URL;
    const zalo = process.env.NEXT_PUBLIC_ZALO_URL;
    const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
    if (messenger) {
      window.open(messenger + "?ref=webcraft-lead", "_blank", "noopener,noreferrer");
      navigator.clipboard?.writeText(text).catch(() => undefined);
      setSent(true);
    } else if (zalo) {
      window.open(zalo, "_blank", "noopener,noreferrer");
      navigator.clipboard?.writeText(text).catch(() => undefined);
      setSent(true);
    } else if (email) {
      window.location.href = "mailto:" + email + "?subject=" + encodeURIComponent("Yêu cầu tư vấn website") + "&body=" + encodeURIComponent(text);
      setSent(true);
    } else {
      navigator.clipboard?.writeText(text).then(() => setSent(true)).catch(() => setSent(false));
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <div className="announcement"><span className="announcement-dot" /> WE TURN GOOD IDEAS INTO GREAT DIGITAL EXPERIENCES <span className="announcement-star">✳</span> NHẬN DỰ ÁN THIẾT KẾ WEBSITE</div>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="WebCraft trang chủ"><span className="brand-mark">W<span>✳</span></span><span>webcraft<span className="brand-period">.</span></span></a>
        <nav className="desktop-nav" aria-label="Điều hướng chính">
          <a href="#work">Dự án</a><a href="#services">Dịch vụ</a><a href="#process">Quy trình</a><a href="#about">Về chúng tôi</a>
        </nav>
        <a className="header-cta" href="#contact">Bắt đầu dự án <ArrowUpRight size={16} /></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Đóng menu" : "Mở menu"}>{menuOpen ? <X /> : <Menu />}</button>
      </header>
      <AnimatePresence>
        {menuOpen && <motion.nav className="mobile-menu" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} aria-label="Menu di động">
          {[["Dự án", "#work"], ["Dịch vụ", "#services"], ["Quy trình", "#process"], ["Về chúng tôi", "#about"], ["Liên hệ", "#contact"]].map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}<ArrowUpRight size={17} /></a>)}
        </motion.nav>}
      </AnimatePresence>

      <section className="hero section-wrap" id="top">
        <div className="hero-copy">
          <Reveal><div className="eyebrow"><span className="eyebrow-line" /> DIGITAL STUDIO FOR AMBITIOUS BRANDS</div></Reveal>
          <Reveal delay={0.08}><h1>Make your<br /><span className="headline-italic">brand</span> <span className="headline-outline">move.</span><span className="headline-star">✳</span></h1></Reveal>
          <Reveal delay={0.16}><p className="hero-description">Một website tốt không chỉ để hiện diện. Nó giúp khách hàng hiểu bạn, tin bạn và sẵn sàng chọn bạn.</p></Reveal>
          <Reveal delay={0.22}><div className="hero-actions"><a className="button button-dark" href="#contact">Bắt đầu xây dựng <ArrowUpRight size={18} /></a><a className="text-link" href="#work">Khám phá dự án <ArrowDown size={16} /></a></div></Reveal>
          <div className="hero-footnote"><span>DESIGN WITH INTENTION.</span><span>BUILT TO MAKE AN IMPACT.</span></div>
        </div>
        <div className="hero-art" aria-label="Minh họa các giao diện website sáng tạo">
          <motion.div className="orbit orbit-one" animate={reduce ? undefined : { rotate: 360 }} transition={{ duration: 32, repeat: Infinity, ease: "linear" }} />
          <motion.div className="orbit orbit-two" animate={reduce ? undefined : { rotate: -360 }} transition={{ duration: 42, repeat: Infinity, ease: "linear" }} />
          <motion.div className="hero-sticker sticker-top" animate={reduce ? undefined : { y: [0, -9, 0], rotate: [7, 11, 7] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}>GOOD<br />IDEAS<br /><span>✳</span></motion.div>
          <motion.div className="hero-window" initial={{ opacity: 0, scale: 0.92, rotate: 4 }} animate={{ opacity: 1, scale: 1, rotate: -5 }} transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}>
            <div className="window-bar"><span /><span /><span /><small>yourbrand.studio</small></div>
            <div className="window-image"><img src="https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1100&q=85" alt="Không gian triển lãm nghệ thuật đầy màu sắc" /><div className="window-image-label">A NEW<br />POINT OF VIEW<span>↗</span></div></div>
            <div className="window-bottom"><span>CREATIVE DIRECTION / 2026</span><strong>Make it<br />memorable.</strong></div>
          </motion.div>
          <motion.div className="hero-sticker sticker-side" animate={reduce ? undefined : { y: [0, 10, 0], rotate: [-9, -5, -9] }} transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}><Sparkles size={19} /><span>BUILT<br />FOR YOU</span></motion.div>
          <div className="hero-caption"><MousePointer2 size={14} /> YOUR NEXT CHAPTER STARTS HERE</div>
        </div>
        <a className="scroll-cue" href="#intro"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
      </section>

      <section className="intro-band" id="intro"><div className="intro-band-inner"><span>✳ NOT JUST ANOTHER WEBSITE</span><p>Đừng để thương hiệu của bạn <em>trông giống tất cả.</em></p><span>MAKE IT YOURS ✳</span></div></section>

      <section className="section-wrap work-section" id="work">
        <div className="section-heading"><Reveal><div className="eyebrow"><span className="eyebrow-line" /> SELECTED WORK / 2026</div><h2>Ideas made<br /><span className="headline-italic">visible.</span></h2></Reveal><Reveal delay={0.12}><p className="section-intro">Mỗi thương hiệu có một câu chuyện riêng. Chúng tôi tạo ra không gian số để câu chuyện ấy được kể theo cách đáng nhớ.</p></Reveal></div>
        <div className="project-grid">
          {projects.map((project, index) => <Reveal key={project.number} delay={index * 0.08}><article className={"project-card " + project.className}>
            <div className="project-top"><span>{project.number} / 03</span><span className="project-tag">{project.tag}</span></div>
            <div className="project-visual"><img src={project.image} alt={"Hình ảnh cảm hứng cho dự án " + project.name} loading="lazy" /><div className="project-overlay"><span>{project.name}</span><ArrowUpRight size={24} /></div></div>
            <div className="project-meta"><div><h3>{project.name}</h3><span>{project.type}</span></div><p>{project.description}</p></div>
          </article></Reveal>)}
        </div>
        <p className="work-note">* Hình ảnh và concept trưng bày mang tính minh họa cho năng lực sáng tạo và định hướng thiết kế.</p>
      </section>

      <section className="manifesto" id="about">
        <div className="manifesto-shape shape-a">✳</div><div className="manifesto-shape shape-b">✳</div>
        <div className="manifesto-content"><Reveal><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> THE WEBCRAFT APPROACH</div><h2>Less ordinary.<br /><span>More</span> <em>you.</em></h2><p>Chúng tôi tin rằng website không nên là một chiếc khuôn có sẵn. Nó phải phản ánh cá tính thương hiệu, giải quyết nhu cầu thật và tạo ra trải nghiệm khiến khách hàng muốn ở lại.</p><a className="button button-light" href="#contact">Kể chúng tôi nghe ý tưởng <ArrowUpRight size={18} /></a></Reveal></div>
        <div className="manifesto-side-note">STRATEGY<br />MEETS<br />CREATIVITY.</div>
      </section>

      <section className="section-wrap services-section" id="services">
        <div className="section-heading services-heading"><Reveal><div className="eyebrow"><span className="eyebrow-line" /> WHAT WE CREATE</div><h2>Built around<br /><span className="headline-italic">your next move.</span></h2></Reveal><Reveal delay={0.12}><p className="section-intro">Từ cửa hàng đầu tiên đến thương hiệu đang phát triển — chọn đúng trải nghiệm cho mục tiêu của bạn.</p></Reveal></div>
        <div className="services-list">{services.map((service, index) => <Reveal key={service.number} delay={index * 0.04}><article className="service-row"><span className="service-number">{service.number}</span><div className="service-icon"><service.icon size={25} strokeWidth={1.6} /></div><div className="service-copy"><h3>{service.title}</h3><p>{service.text}</p></div><ArrowUpRight className="service-arrow" size={24} /></article></Reveal>)}</div>
        <div className="services-bottom"><span><Zap size={16} /> MADE TO FIT YOUR BUSINESS</span><a href="#contact">Tìm giải pháp phù hợp <ArrowRight size={16} /></a></div>
      </section>

      <section className="process-section" id="process"><div className="section-wrap"><div className="section-heading"><Reveal><div className="eyebrow"><span className="eyebrow-line" /> SIMPLE, CLEAR, COLLABORATIVE</div><h2>From first thought<br />to <span className="headline-italic">launch day.</span></h2></Reveal><Reveal delay={0.12}><p className="section-intro">Một quy trình rõ ràng để bạn luôn biết điều gì đang diễn ra và website đang tiến đến đâu.</p></Reveal></div><div className="process-grid">{steps.map((step, index) => <Reveal key={step[0]} delay={index * 0.08}><article className="process-card"><div className="process-card-top"><span>{step[0]}</span><ArrowUpRight size={18} /></div><div className="process-symbol">{index === 0 ? <Compass /> : index === 1 ? <PenTool /> : index === 2 ? <Code2 /> : <CheckCircle2 />}</div><h3>{step[1]}</h3><p>{step[2]}</p></article></Reveal>)}</div></div></section>

      <section className="section-wrap promise-section"><Reveal><div className="promise-card"><div className="promise-copy"><div className="eyebrow"><span className="eyebrow-line" /> THE DETAILS MATTER</div><h2>Thoughtful<br />by <span className="headline-italic">design.</span></h2><p>Đẹp là điểm bắt đầu. Trải nghiệm tốt mới là điều giữ chân khách hàng.</p></div><div className="promise-points"><div><Check size={18} /><span>Responsive trên điện thoại, tablet và desktop</span></div><div><Check size={18} /><span>Thiết kế theo nhận diện và mục tiêu thương hiệu</span></div><div><Check size={18} /><span>Tối ưu tốc độ và trải nghiệm sử dụng</span></div><div><Check size={18} /><span>Cấu trúc rõ ràng, sẵn sàng mở rộng</span></div><div><Check size={18} /><span>Hướng dẫn bàn giao và hỗ trợ sau triển khai</span></div></div><div className="promise-doodle">GOOD<br />DESIGN<br /><span>✳</span><br />GOOD<br />BUSINESS</div></div></Reveal></section>

      <section className="faq-section"><div className="section-wrap faq-layout"><Reveal><div className="eyebrow"><span className="eyebrow-line" /> GOOD TO KNOW</div><h2>Questions?<br /><span className="headline-italic">We got you.</span></h2><p className="section-intro">Một vài điều bạn có thể đang muốn biết trước khi bắt đầu.</p></Reveal><div className="faq-list">{faqs.map((faq, index) => <div className={"faq-item " + (activeFaq === index ? "faq-active" : "")} key={faq[0]}><button onClick={() => setActiveFaq(activeFaq === index ? null : index)} aria-expanded={activeFaq === index}><span>{faq[0]}</span><ChevronDown size={19} /></button><AnimatePresence initial={false}>{activeFaq === index && <motion.div className="faq-answer" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28 }}><p>{faq[1]}</p></motion.div>}</AnimatePresence></div>)}</div></div></section>

      <section className="contact-section" id="contact"><div className="contact-sticker">LET'S<br />MAKE<br /><span>✳</span> IT HAPPEN</div><div className="section-wrap contact-layout"><div className="contact-copy"><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> HAVE A PROJECT IN MIND?</div><h2>Let's make<br />something<br /><em>matter.</em></h2><p>Chia sẻ ý tưởng của bạn. Chúng tôi sẽ cùng tìm ra hướng đi phù hợp — bắt đầu từ một cuộc trò chuyện.</p><div className="contact-bottom-note">NO PRESSURE. JUST A GOOD CONVERSATION.</div></div><div className="contact-form-wrap"><form className="contact-form" onSubmit={submitLead}><div className="form-heading"><span>START A PROJECT</span><span>01 — 05</span></div><label>Họ và tên<input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Tên của bạn" /></label><label>Email / Số điện thoại<input required value={form.contact} onChange={e => setForm({ ...form, contact: e.target.value })} placeholder="Cách tốt nhất để liên hệ" /></label><label>Bạn đang kinh doanh gì?<input value={form.business} onChange={e => setForm({ ...form, business: e.target.value })} placeholder="Ví dụ: thời trang, mỹ phẩm, dịch vụ..." /></label><label>Bạn cần gì?<select value={form.need} onChange={e => setForm({ ...form, need: e.target.value })}><option>Website cửa hàng / bán hàng</option><option>Website giới thiệu doanh nghiệp</option><option>Portfolio cá nhân / thương hiệu</option><option>Landing page quảng cáo</option><option>Thiết kế lại website hiện tại</option><option>Chưa xác định — cần tư vấn</option></select></label><label>Chia sẻ thêm về dự án<textarea rows={3} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Mục tiêu, phong cách hoặc tính năng bạn mong muốn..." /></label><button className="button button-lime form-submit" type="submit">Gửi yêu cầu tư vấn <ArrowUpRight size={18} /></button>{sent && <p className="form-success"><CheckCircle2 size={17} /> Thông tin đã được chuẩn bị. Hãy gửi nội dung đã sao chép qua kênh liên hệ của WebCraft.</p>}<p className="form-privacy">Thông tin của bạn chỉ được sử dụng để liên hệ và tư vấn dự án.</p></form></div></div></section>

      <footer className="site-footer"><div className="footer-main"><a className="brand brand-footer" href="#top"><span className="brand-mark">W<span>✳</span></span><span>webcraft<span className="brand-period">.</span></span></a><p>Digital experiences<br />made with intention.</p><a className="footer-top" href="#top">BACK TO TOP ↑</a></div><div className="footer-bottom"><span>© 2026 WEBCRAFT STUDIO. ALL RIGHTS RESERVED.</span><span>DESIGNED TO BE DIFFERENT. ✳</span><a href="#contact">LET'S TALK <ArrowUpRight size={14} /></a></div></footer>
    </main>
  );
}

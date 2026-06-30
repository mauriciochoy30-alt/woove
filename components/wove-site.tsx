"use client"

import React, { useState, useEffect, useRef, useCallback } from "react"

/* ── Types ────────────────────────────────────────────── */
type Lang = "en" | "es"
type ServiceId = "web" | "ux" | "seo" | "brand"

/* ── Translation helper ───────────────────────────────── */
function T({ en, es, lang }: { en: React.ReactNode; es: React.ReactNode; lang: Lang }) {
  return lang === "en" ? <>{en}</> : <>{es}</>
}

function LangToggle({ lang, setLang, dark }: { lang: Lang; setLang: (l: Lang) => void; dark: boolean }) {
  return (
    <div style={{ position: "relative", display: "inline-flex", alignItems: "center" }}>
      <select
        value={lang}
        onChange={(e) => setLang(e.target.value as Lang)}
        aria-label="Language"
        style={{
          appearance: "none",
          WebkitAppearance: "none",
          background: "transparent",
          border: `1px solid ${dark ? "rgba(255,255,255,0.12)" : "#E5DDD4"}`,
          borderRadius: "2px",
          color: dark ? "#B5A99A" : "#4A4440",
          fontSize: "0.75rem",
          fontWeight: 500,
          letterSpacing: "0.06em",
          cursor: "pointer",
          padding: "0.3rem 1.75rem 0.3rem 0.65rem",
          outline: "none",
          transition: "border-color 200ms ease, color 200ms ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.borderColor = dark ? "rgba(255,255,255,0.3)" : "#B5A99A")}
        onMouseLeave={(e) => (e.currentTarget.style.borderColor = dark ? "rgba(255,255,255,0.12)" : "#E5DDD4")}
      >
        <option value="en">EN</option>
        <option value="es">ES</option>
      </select>
      {/* chevron */}
      <svg
        width="10" height="6" viewBox="0 0 10 6" fill="none"
        style={{ position: "absolute", right: "0.5rem", pointerEvents: "none" }}
      >
        <path d="M1 1l4 4 4-4" stroke={dark ? "#B5A99A" : "#7A6E64"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  )
}

/* ── Service data ─────────────────────────────────────── */
const SERVICES: {
  id: ServiceId
  num: string
  cardImage: string
  panelImage: string
  en: { title: string; short: string; desc: string; deliverables: string[]; forWho: string }
  es: { title: string; short: string; desc: string; deliverables: string[]; forWho: string }
}[] = [
  {
    id: "web",
    num: "01",
    cardImage: "/Website Design & Development.png",
    panelImage: "/Website Design & Development.png",
    en: {
      title: "Website Design & Development",
      short: "Custom sites built to convert visitors into clients.",
      desc: "We design and build websites from the ground up — strategy first, always. No templates, no shortcuts. Every decision is grounded in your business goals and your users' needs.",
      deliverables: [
        "Discovery & strategy brief",
        "UX wireframes & flows",
        "Visual design system",
        "Custom front-end development",
        "CMS integration & training",
        "Performance optimization & launch",
      ],
      forWho: "E-commerce brands, professional services, and startups launching or relaunching their digital presence.",
    },
    es: {
      title: "Diseño y Desarrollo Web",
      short: "Sitios a medida que convierten visitantes en clientes.",
      desc: "Diseñamos y construimos sitios web desde cero — estrategia primero, siempre. Sin plantillas, sin atajos. Cada decisión está fundamentada en tus objetivos y las necesidades de tus usuarios.",
      deliverables: [
        "Brief de descubrimiento y estrategia",
        "Wireframes y flujos UX",
        "Sistema de diseño visual",
        "Desarrollo front-end personalizado",
        "Integración CMS y capacitación",
        "Optimización de rendimiento y lanzamiento",
      ],
      forWho: "Marcas de e-commerce, servicios profesionales y startups lanzando o relanzando su presencia digital.",
    },
  },
  {
    id: "ux",
    num: "02",
    cardImage: "/UXUI Strategy Audits.png",
    panelImage: "/UXUI Strategy Audits.png",
    en: {
      title: "UX/UI Strategy & Audits",
      short: "Find the friction. Fix what moves the needle.",
      desc: "We map your users' journeys, identify where they drop off, and redesign the moments that matter most. Data-informed and empathy-led — we don't guess, we audit, analyse, then act.",
      deliverables: [
        "Heuristic audit report",
        "User journey mapping",
        "Friction & drop-off analysis",
        "Redesign recommendations",
        "A/B test hypotheses",
        "Phased implementation roadmap",
      ],
      forWho: "Brands with an existing site that's underperforming — traffic without conversions, or a product that confuses its users.",
    },
    es: {
      title: "Estrategia y Auditorías UX/UI",
      short: "Encontrar la fricción. Arreglar lo que realmente importa.",
      desc: "Mapeamos los recorridos de tus usuarios, identificamos dónde abandonan y rediseñamos los momentos más importantes. Basados en datos, guiados por empatía.",
      deliverables: [
        "Informe de auditoría heurística",
        "Mapeo de recorrido de usuario",
        "Análisis de fricción y abandono",
        "Recomendaciones de rediseño",
        "Hipótesis de pruebas A/B",
        "Hoja de ruta de implementación",
      ],
      forWho: "Marcas con un sitio existente que no convierte — tráfico sin resultados, o un producto que confunde a sus usuarios.",
    },
  },
  {
    id: "seo",
    num: "03",
    cardImage: "/SEO & Organic Growth.png",
    panelImage: "/SEO & Organic Growth.png",
    en: {
      title: "SEO & Organic Growth",
      short: "Traffic that compounds, not traffic that evaporates.",
      desc: "Strategy-led SEO built for the long game. We combine deep technical auditing with content strategy and intent-based keyword research to build search visibility that grows — not just spikes.",
      deliverables: [
        "Full technical SEO audit",
        "Keyword & search intent research",
        "Content strategy & calendar",
        "On-page & structural optimization",
        "Link acquisition plan",
        "Monthly reporting & iteration",
      ],
      forWho: "Brands that need to be found — new sites establishing authority, or existing sites whose organic traffic has plateaued.",
    },
    es: {
      title: "SEO y Crecimiento Orgánico",
      short: "Tráfico que crece, no tráfico que desaparece.",
      desc: "SEO estratégico construido para el largo plazo. Combinamos auditoría técnica profunda con estrategia de contenido e investigación de palabras clave para construir visibilidad que crece.",
      deliverables: [
        "Auditoría SEO técnica completa",
        "Investigación de palabras clave e intención",
        "Estrategia y calendario de contenido",
        "Optimización on-page y estructural",
        "Plan de adquisición de enlaces",
        "Reportes mensuales e iteración",
      ],
      forWho: "Marcas que necesitan ser encontradas — nuevos sitios estableciendo autoridad, o sitios existentes con tráfico orgánico estancado.",
    },
  },
  {
    id: "brand",
    num: "04",
    cardImage: "/Branding & Content Creation.png",
    panelImage: "/Branding & Content Creation.png",
    en: {
      title: "Branding & Content Creation",
      short: "Identity systems with a clear point of view.",
      desc: "We build brand identities that stand for something — visual systems, voice, and content that work together to tell a coherent story across every touchpoint, from first impression to loyal repeat.",
      deliverables: [
        "Brand positioning & strategy",
        "Logo design & visual identity",
        "Color, type & grid system",
        "Brand guidelines document",
        "Content templates & frameworks",
        "Copywriting & tone of voice",
      ],
      forWho: "New ventures and established businesses ready to redefine how they present themselves to the world.",
    },
    es: {
      title: "Branding y Creación de Contenido",
      short: "Sistemas de identidad con punto de vista claro.",
      desc: "Construimos identidades de marca que representan algo — sistemas visuales, voz y contenido que trabajan juntos para contar una historia coherente en cada punto de contacto.",
      deliverables: [
        "Posicionamiento y estrategia de marca",
        "Diseño de logo e identidad visual",
        "Sistema de color, tipografía y grilla",
        "Documento de guías de marca",
        "Plantillas y marcos de contenido",
        "Copywriting y tono de voz",
      ],
      forWho: "Nuevos emprendimientos y empresas establecidas listas para redefinir cómo se presentan al mundo.",
    },
  },
]

const MARQUEE_ITEMS = [
  "Website Design", "UX/UI Strategy", "SEO", "Brand Identity",
  "Content Strategy", "Organic Growth", "Digital Strategy", "Conversion",
  "Website Design", "UX/UI Strategy", "SEO", "Brand Identity",
  "Content Strategy", "Organic Growth", "Digital Strategy", "Conversion",
]

/* ══════════════════════════════════════════════════════════
   NAV
   ══════════════════════════════════════════════════════════ */
function Nav({ lang, setLang, onOpenService }: { lang: Lang; setLang: (l: Lang) => void; onOpenService: (id: ServiceId) => void }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  const navLinks = [
    { href: "#services", en: "Services", es: "Servicios" },
    { href: "#about", en: "About", es: "Nosotros" },
    { href: "#contact", en: "Contact", es: "Contacto" },
  ]

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          background: scrolled ? "rgba(250,248,245,0.95)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? "1px solid #E5DDD4" : "1px solid transparent",
          transition: "background 400ms ease, border-color 400ms ease",
        }}
      >
        <div style={{ padding: "0 clamp(1.5rem,5vw,5rem)", display: "flex", alignItems: "center", justifyContent: "space-between", height: 68 }}>
          <a href="#" className="flex items-center gap-1" aria-label="Woove home" style={{ flexShrink: 0, marginRight: "auto", position: "relative", zIndex: 1 }}>
            <span className="font-serif-display text-2xl" style={{ color: "#1C1917" }}>Woove</span>
            <span className="inline-block rounded-full mt-0.5" style={{ width: 6, height: 6, background: "#C1624A", flexShrink: 0 }} aria-hidden="true" />
          </a>

          {/* Centered nav links */}
          <div className="hidden lg:flex items-center gap-8" style={{ position: "absolute", left: "50%", transform: "translateX(-50%)" }}>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                style={{ fontSize: "0.875rem", fontWeight: 500, color: "#4A4440", textDecoration: "none", transition: "color 200ms ease", padding: "0.25rem 0" }}
                onMouseEnter={(e) => ((e.currentTarget.style.color = "#1C1917"))}
                onMouseLeave={(e) => ((e.currentTarget.style.color = "#4A4440"))}
              >
                <T en={link.en} es={link.es} lang={lang} />
              </a>
            ))}
          </div>

          {/* Right side: CTA + lang */}
          <div className="hidden lg:flex items-center gap-4" style={{ flexShrink: 0 }}>
            <a
              href="#contact"
              style={{
                display: "inline-flex", alignItems: "center", padding: "0.55rem 1.25rem",
                background: "#C1624A", color: "#fff", fontSize: "0.8125rem", fontWeight: 500,
                borderRadius: "2px", textDecoration: "none", transition: "background 200ms ease",
                whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#A85239")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#C1624A")}
            >
              <T en="Start a project" es="Iniciar proyecto" lang={lang} />
            </a>
            <LangToggle lang={lang} setLang={setLang} dark={false} />
          </div>

          <button
            className="lg:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span className="block w-5 h-px transition-transform duration-300" style={{ background: "#1C1917", transform: menuOpen ? "translateY(5px) rotate(45deg)" : undefined }} />
            <span className="block w-5 h-px transition-opacity duration-300" style={{ background: "#1C1917", opacity: menuOpen ? 0 : 1 }} />
            <span className="block w-5 h-px transition-transform duration-300" style={{ background: "#1C1917", transform: menuOpen ? "translateY(-5px) rotate(-45deg)" : undefined }} />
          </button>
        </div>
      </nav>

      <div
        className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 lg:hidden"
        style={{ background: "#FAF8F5", opacity: menuOpen ? 1 : 0, pointerEvents: menuOpen ? "auto" : "none", transition: "opacity 300ms ease" }}
      >
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={closeMenu} className="font-serif-display text-4xl" style={{ color: "#1C1917" }}>
            <T en={link.en} es={link.es} lang={lang} />
          </a>
        ))}
        <LangToggle lang={lang} setLang={setLang} dark={false} />
      </div>
    </>
  )
}

/* ══════════════════════════════════════════════════════════
   HERO — split layout with editorial image + GSAP parallax
   ══════════════════════════════════════════════════════════ */
function Hero({ lang }: { lang: Lang }) {
  const heroRef = useRef<HTMLElement>(null)
  const imageWrapRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let cleanup: (() => void) | undefined
    import("gsap").then(async ({ gsap }) => {
      const { ScrollTrigger } = await import("gsap/ScrollTrigger")
      gsap.registerPlugin(ScrollTrigger)

      if (!imageWrapRef.current || !imgRef.current || !overlayRef.current) return

      // Entrance animation — image zooms in from slightly larger scale + fades in
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } })
      tl.fromTo(
        imgRef.current,
        { scale: 1.1, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.4 },
        0
      )
      tl.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.9 },
        0.1
      )

      // Scroll parallax
      const st = ScrollTrigger.create({
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        onUpdate: (self) => {
          if (imageWrapRef.current) {
            gsap.set(imageWrapRef.current, { y: self.progress * 80 })
          }
        },
      })

      cleanup = () => { tl.kill(); st.kill() }
    })
    return () => cleanup?.()
  }, [])

  return (
    <section
      ref={heroRef}
      id="hero"
      aria-labelledby="hero-heading"
      style={{ minHeight: "100dvh", position: "relative", display: "flex", alignItems: "center", overflow: "hidden" }}
    >
      {/* Full-bleed background image with parallax */}
      <div ref={imageWrapRef} style={{ position: "absolute", inset: "-10% 0", willChange: "transform", zIndex: 0 }}>
        <img
          ref={imgRef}
          src="/hero.png"
          alt=""
          aria-hidden="true"
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center right", opacity: 0 }}
        />
      </div>

      {/* Overlay — cream gradient left-to-right so text stays readable */}
      <div ref={overlayRef} style={{
        position: "absolute", inset: 0, zIndex: 1, opacity: 0,
        background: "linear-gradient(to right, rgba(250,248,245,0.97) 0%, rgba(250,248,245,0.88) 45%, rgba(250,248,245,0.35) 70%, rgba(250,248,245,0.05) 100%)",
      }} />

      {/* Content */}
      <div
        style={{
          position: "relative", zIndex: 2,
          width: "100%",
          padding: "7rem clamp(1.5rem,5vw,5rem) 5rem clamp(1.5rem,5vw,5rem)",
          maxWidth: 680,
        }}
      >
        <div className="animate-hero-wordmark" style={{ marginBottom: "1.5rem" }}>
          <span className="wove-label" style={{ color: "#C1624A" }}>
            <T en="Global Digital Agency" es="Agencia Digital Global" lang={lang} />
          </span>
        </div>

        <h1
          id="hero-heading"
          className="font-serif-display animate-hero-tagline"
          style={{ fontSize: "clamp(2.75rem,5vw,5.5rem)", lineHeight: 1.08, color: "#1C1917", letterSpacing: "-0.02em", marginBottom: "1.75rem" }}
        >
          <T
            en={<>We build<br />digital brands<br />that grow.</>}
            es={<>Construimos<br />marcas digitales<br />que crecen.</>}
            lang={lang}
          />
        </h1>

        <p
          className="animate-hero-desc"
          style={{ color: "#4A4440", fontSize: "clamp(1rem,1.3vw,1.125rem)", lineHeight: 1.7, maxWidth: 420, marginBottom: "2.5rem" }}
        >
          <T
            en="Design, UX, and SEO — woven into one system. Strategy-first, always."
            es="Diseño, UX y SEO — tejidos en un sistema. Estrategia primero, siempre."
            lang={lang}
          />
        </p>

        <div className="animate-hero-cta1 flex flex-wrap items-center gap-3">
          <a
            href="#contact"
            style={{
              display: "inline-flex", alignItems: "center", padding: "0.8rem 1.75rem",
              background: "#C1624A", color: "#fff", fontSize: "0.875rem", fontWeight: 500,
              borderRadius: "2px", textDecoration: "none", transition: "background 200ms ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#A85239")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#C1624A")}
          >
            <T en="Start a project" es="Iniciar un proyecto" lang={lang} />
          </a>
          <a
            href="#services"
            style={{
              display: "inline-flex", alignItems: "center", gap: "0.4rem",
              padding: "0.8rem 1.75rem", background: "rgba(250,248,245,0.6)", color: "#1C1917",
              fontSize: "0.875rem", fontWeight: 500, borderRadius: "2px",
              border: "1px solid #C8BFB5", textDecoration: "none", transition: "border-color 200ms, background 200ms",
              backdropFilter: "blur(4px)",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#B5A99A"; e.currentTarget.style.background = "rgba(240,237,231,0.85)" }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#C8BFB5"; e.currentTarget.style.background = "rgba(250,248,245,0.6)" }}
          >
            <T en="Our services" es="Nuestros servicios" lang={lang} />
            <span>↓</span>
          </a>
        </div>

      </div>

    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   MARQUEE TICKER
   ══════════════════════════════════════════════════════════ */
function MarqueeTicker({ lang }: { lang: Lang }) {
  return (
    <div
      style={{ background: "#1C1917", padding: "0.9rem 0", overflow: "hidden", borderTop: "1px solid #2A2522", borderBottom: "1px solid #2A2522" }}
      aria-hidden="true"
    >
      <style>{`
        @keyframes marquee-scroll {
          from { transform: translateX(0) }
          to { transform: translateX(-50%) }
        }
        .marquee-track {
          display: flex;
          width: max-content;
          animation: marquee-scroll 28s linear infinite;
        }
        .marquee-track:hover {
          animation-play-state: paused;
        }
      `}</style>
      <div className="marquee-track">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
          <span key={i} style={{ display: "inline-flex", alignItems: "center", whiteSpace: "nowrap", paddingRight: "2.5rem" }}>
            <span style={{ fontSize: "0.8125rem", fontWeight: 500, letterSpacing: "0.06em", textTransform: "uppercase", color: "#B5A99A" }}>
              {item}
            </span>
            <span style={{ display: "inline-block", width: 4, height: 4, borderRadius: "50%", background: "#C1624A", marginLeft: "2.5rem", flexShrink: 0 }} />
          </span>
        ))}
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════════
   SERVICE DETAIL PANEL
   ══════════════════════════════════════════════════════════ */
function ServiceDetailPanel({ activeId, lang, onClose }: { activeId: ServiceId | null; lang: Lang; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null)
  const isOpen = activeId !== null
  const svc = SERVICES.find((s) => s.id === activeId)

  // GSAP slide-in/out
  useEffect(() => {
    import("gsap").then(({ gsap }) => {
      if (!panelRef.current) return
      if (isOpen) {
        gsap.fromTo(panelRef.current, { x: "100%" }, { x: "0%", duration: 0.55, ease: "power3.out" })
      } else {
        gsap.to(panelRef.current, { x: "100%", duration: 0.4, ease: "power3.in" })
      }
    })
  }, [isOpen])

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose() }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [onClose])

  // Lock scroll when open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [isOpen])

  const content = svc ? (lang === "en" ? svc.en : svc.es) : null

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: "fixed", inset: 0, zIndex: 60,
          background: "rgba(28,25,23,0.6)", backdropFilter: "blur(4px)",
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? "auto" : "none",
          transition: "opacity 400ms ease",
        }}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={content?.title}
        style={{
          position: "fixed", top: 0, right: 0, bottom: 0, zIndex: 70,
          width: "min(680px, 100vw)",
          background: "#1C1917",
          overflowY: "auto",
          transform: "translateX(100%)",
          willChange: "transform",
        }}
      >
        {svc && content && (
          <div style={{ padding: "clamp(2rem,5vw,4rem)" }}>
            {/* Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "2.5rem" }}>
              <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: "5rem", color: "rgba(255,255,255,0.06)", lineHeight: 1, userSelect: "none" }}>
                {svc.num}
              </span>
              <button
                onClick={onClose}
                aria-label="Close"
                style={{
                  width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center",
                  background: "rgba(255,255,255,0.06)", border: "none", cursor: "pointer",
                  color: "#B5A99A", fontSize: "1.25rem", borderRadius: "2px",
                  transition: "background 200ms ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.12)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.06)")}
              >
                ✕
              </button>
            </div>

            {/* Title */}
            <span className="wove-label" style={{ color: "#C1624A", display: "block", marginBottom: "0.75rem" }}>
              <T en="Service" es="Servicio" lang={lang} />
            </span>
            <h2
              className="font-serif-display"
              style={{ fontSize: "clamp(1.75rem,4vw,2.75rem)", color: "#FAF8F5", lineHeight: 1.15, marginBottom: "1.5rem" }}
            >
              {content.title}
            </h2>

            {/* Panel image */}
            <div style={{ width: "100%", aspectRatio: "16/7", overflow: "hidden", borderRadius: "2px", marginBottom: "2rem" }}>
              <img
                src={svc.panelImage}
                alt={content.title}
                style={{ width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(20%)" }}
              />
            </div>

            {/* Description */}
            <p style={{ color: "#B5A99A", fontSize: "1.0625rem", lineHeight: 1.75, marginBottom: "2.5rem" }}>
              {content.desc}
            </p>

            {/* Deliverables */}
            <div style={{ marginBottom: "2rem" }}>
              <p className="wove-label" style={{ color: "#7A6E64", marginBottom: "1rem" }}>
                <T en="What's included" es="Qué incluye" lang={lang} />
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.6rem 1.5rem" }}>
                {content.deliverables.map((d) => (
                  <div key={d} style={{ display: "flex", alignItems: "baseline", gap: "0.5rem", fontSize: "0.9375rem", color: "#FAF8F5" }}>
                    <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#C1624A", flexShrink: 0, display: "inline-block", marginTop: 2 }} />
                    {d}
                  </div>
                ))}
              </div>
            </div>

            {/* Who it's for */}
            <div style={{ padding: "1.25rem", background: "rgba(255,255,255,0.04)", borderRadius: "2px", marginBottom: "2.5rem", border: "1px solid rgba(255,255,255,0.06)" }}>
              <p className="wove-label" style={{ color: "#7A6E64", marginBottom: "0.5rem" }}>
                <T en="Who it's for" es="Para quién es" lang={lang} />
              </p>
              <p style={{ color: "#B5A99A", fontSize: "0.9375rem", lineHeight: 1.6 }}>
                {content.forWho}
              </p>
            </div>

            {/* CTA */}
            <a
              href="#contact"
              onClick={onClose}
              style={{
                display: "inline-flex", alignItems: "center", gap: "0.5rem",
                padding: "0.875rem 2rem", background: "#C1624A", color: "#fff",
                fontSize: "0.875rem", fontWeight: 500, borderRadius: "2px",
                textDecoration: "none", transition: "background 200ms ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#A85239")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#C1624A")}
            >
              <T en="Start this project" es="Iniciar este proyecto" lang={lang} />
              <span>→</span>
            </a>
          </div>
        )}
      </div>
    </>
  )
}

/* ══════════════════════════════════════════════════════════
   SERVICES — dark section, 4 image cards, detail panel
   ══════════════════════════════════════════════════════════ */
function Services({ lang, onOpenService }: { lang: Lang; onOpenService: (id: ServiceId) => void }) {
  return (
    <section id="services" style={{ padding: "clamp(5rem,9vw,8rem) 0", background: "#1C1917" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 clamp(1.25rem,5vw,5rem)" }}>
        {/* Header */}
        <div className="g-fade-up" style={{ marginBottom: "clamp(2.5rem,5vw,4rem)", display: "flex", flexWrap: "wrap", gap: "2rem", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div>
            <span className="wove-label" style={{ color: "#C1624A", display: "block", marginBottom: "0.75rem" }}>
              <T en="What We Do" es="Lo que hacemos" lang={lang} />
            </span>
            <h2
              className="font-serif-display"
              style={{ fontSize: "clamp(2rem,4vw,3.25rem)", color: "#FAF8F5", lineHeight: 1.1, maxWidth: 560 }}
            >
              <T en="Four disciplines. One system." es="Cuatro disciplinas. Un sistema." lang={lang} />
            </h2>
          </div>
          <p style={{ color: "#7A6E64", fontSize: "0.9375rem", maxWidth: 340, lineHeight: 1.7 }}>
            <T
              en="Every service we offer works together from the start. Because a site that looks good but can't be found isn't working."
              es="Cada servicio trabaja junto desde el inicio. Porque un sitio que se ve bien pero no se encuentra no está funcionando."
              lang={lang}
            />
          </p>
        </div>

        {/* Cards grid */}
        <div
          className="g-stagger"
          style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1px", background: "rgba(255,255,255,0.06)" }}
        >
          {SERVICES.map((svc) => {
            const content = lang === "en" ? svc.en : svc.es
            return (
              <button
                key={svc.id}
                className="g-stagger-item"
                onClick={() => onOpenService(svc.id)}
                aria-label={`View ${content.title} details`}
                style={{
                  all: "unset",
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                  background: "#1C1917",
                  transition: "background 300ms ease",
                  textAlign: "left",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#252220")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "#1C1917")}
              >
                {/* Image thumbnail */}
                <div style={{ width: "100%", aspectRatio: "4/3", overflow: "hidden", position: "relative" }}>
                  <img
                    src={svc.cardImage}
                    alt={content.title}
                    style={{
                      width: "100%", height: "100%", objectFit: "cover",
                      filter: "grayscale(60%)",
                      transition: "filter 400ms ease, transform 400ms ease",
                    }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLImageElement).style.filter = "grayscale(0%)"; (e.currentTarget as HTMLImageElement).style.transform = "scale(1.04)" }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLImageElement).style.filter = "grayscale(60%)"; (e.currentTarget as HTMLImageElement).style.transform = "scale(1)" }}
                  />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(28,25,23,0.5) 0%, transparent 50%)" }} />
                </div>

                {/* Content */}
                <div style={{ padding: "1.75rem 1.75rem 2rem", flex: 1, display: "flex", flexDirection: "column" }}>
                  <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: "0.75rem" }}>
                    <span className="font-serif-display" style={{ fontSize: "1.5rem", color: "rgba(255,255,255,0.15)", lineHeight: 1 }}>{svc.num}</span>
                    <span style={{ fontSize: "0.8125rem", color: "#C1624A", transition: "transform 200ms ease" }}>→</span>
                  </div>
                  <h3 className="font-serif-display" style={{ fontSize: "1.2rem", color: "#FAF8F5", lineHeight: 1.3, marginBottom: "0.6rem" }}>
                    {content.title}
                  </h3>
                  <p style={{ color: "#7A6E64", fontSize: "0.875rem", lineHeight: 1.6, flex: 1 }}>
                    {content.short}
                  </p>
                  <div style={{ marginTop: "1.25rem", paddingTop: "1rem", borderTop: "1px solid rgba(255,255,255,0.06)", display: "flex", alignItems: "center", gap: "0.4rem" }}>
                    <span style={{ fontSize: "0.8rem", fontWeight: 500, letterSpacing: "0.06em", textTransform: "uppercase", color: "#4A4440" }}>
                      <T en="Explore" es="Explorar" lang={lang} />
                    </span>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   WHO WE WORK WITH — with images
   ══════════════════════════════════════════════════════════ */
function Clients({ lang }: { lang: Lang }) {
  return (
    <section id="clients" style={{ padding: "clamp(5rem,9vw,8rem) 0", background: "#FAF8F5" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 clamp(1.25rem,5vw,5rem)" }}>
        <div className="g-fade-up" style={{ marginBottom: "clamp(2.5rem,5vw,4rem)" }}>
          <span className="wove-label" style={{ display: "block", marginBottom: "0.75rem" }}>
            <T en="Who We Work With" es="Con quién trabajamos" lang={lang} />
          </span>
          <h2 className="font-serif-display" style={{ fontSize: "clamp(2rem,4vw,3rem)", color: "#1C1917", maxWidth: 540 }}>
            <T en="Two types of clients. One approach." es="Dos tipos de clientes. Un mismo enfoque." lang={lang} />
          </h2>
        </div>

        <div className="g-stagger" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "1.5px", background: "#E5DDD4" }}>
          {[
            {
              image: "/e-commerce.png",
              labelEn: "E-commerce brands", labelEs: "Marcas de e-commerce",
              titleEn: "DTC stores, Shopify merchants, product brands.",
              titleEs: "Tiendas DTC, merchants de Shopify, marcas de producto.",
              descEn: "Your store is growing, but your site isn't keeping up. We build end-to-end commerce experiences that convert — from first impression to checkout.",
              descEs: "Tu tienda crece, pero tu sitio no está al ritmo. Construimos experiencias de comercio de principio a fin que convierten — desde la primera impresión hasta el pago.",
              offerings: [
                { en: "Payment flows & checkout design", es: "Flujos de pago y diseño de checkout" },
                { en: "Product pages & collection layouts", es: "Páginas de producto y colecciones" },
                { en: "Cart & abandonment recovery", es: "Carrito y recuperación de abandono" },
                { en: "Shopify custom development", es: "Desarrollo personalizado en Shopify" },
                { en: "SEO & organic traffic growth", es: "SEO y crecimiento de tráfico orgánico" },
                { en: "Conversion rate optimization", es: "Optimización de tasa de conversión" },
              ],
              tags: [{ en: "Shopify", es: "Shopify" }, { en: "DTC", es: "DTC" }, { en: "CRO", es: "CRO" }, { en: "SEO", es: "SEO" }],
            },
            {
              image: "/independent.png",
              labelEn: "Professionals & consultants", labelEs: "Profesionales y consultores",
              titleEn: "Lawyers, coaches, doctors, independent experts.",
              titleEs: "Abogados, coaches, médicos, expertos independientes.",
              descEn: "Your expertise is real. Your online presence doesn't show it yet. We build sites that position you with authority and turn visitors into booked clients.",
              descEs: "Tu expertise es real. Tu presencia online todavía no lo demuestra. Construimos sitios que te posicionan con autoridad y convierten visitas en clientes agendados.",
              offerings: [
                { en: "Meeting & appointment booking", es: "Reserva de reuniones y citas" },
                { en: "Lead capture forms & funnels", es: "Formularios y funnels de captación" },
                { en: "Authority-building content pages", es: "Páginas de contenido de autoridad" },
                { en: "Service & pricing page design", es: "Diseño de páginas de servicios y precios" },
                { en: "Testimonial & case study sections", es: "Secciones de testimonios y casos" },
                { en: "Local & niche SEO", es: "SEO local y de nicho" },
              ],
              tags: [{ en: "Authority", es: "Autoridad" }, { en: "Booking", es: "Reservas" }, { en: "Lead gen", es: "Leads" }, { en: "SEO", es: "SEO" }],
            },
          ].map((block, i) => (
            <div
              key={i}
              className="g-stagger-item"
              style={{ background: "#FAF8F5", display: "flex", flexDirection: "column" }}
            >
              {/* Image */}
              <div style={{ width: "100%", aspectRatio: "16/8", overflow: "hidden" }}>
                <img
                  src={block.image}
                  alt={lang === "en" ? block.labelEn : block.labelEs}
                  style={{ width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(20%)", transition: "transform 500ms ease" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLImageElement).style.transform = "scale(1.04)")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLImageElement).style.transform = "scale(1)")}
                />
              </div>
              <div style={{ padding: "2.5rem 2rem", flex: 1, display: "flex", flexDirection: "column" }}>
                <span className="wove-label" style={{ display: "block", marginBottom: "0.75rem" }}>
                  {lang === "en" ? block.labelEn : block.labelEs}
                </span>
                <h3 className="font-serif-display" style={{ fontSize: "1.4rem", color: "#1C1917", marginBottom: "0.75rem" }}>
                  {lang === "en" ? block.titleEn : block.titleEs}
                </h3>
                <p style={{ color: "#7A6E64", fontSize: "0.9375rem", lineHeight: 1.7, marginBottom: "1.75rem" }}>
                  {lang === "en" ? block.descEn : block.descEs}
                </p>

                {/* What we do for them */}
                <div style={{ borderTop: "1px solid #E5DDD4", paddingTop: "1.5rem", marginTop: "auto" }}>
                  <span className="wove-label" style={{ display: "block", marginBottom: "1rem", color: "#C1624A" }}>
                    <T en="What we build for you" es="Qué construimos para ti" lang={lang} />
                  </span>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem 1rem" }}>
                    {block.offerings.map((o) => (
                      <div key={o.en} style={{ display: "flex", alignItems: "baseline", gap: "0.4rem", fontSize: "0.8125rem", color: "#4A4440", lineHeight: 1.4 }}>
                        <span style={{ width: 4, height: 4, borderRadius: "50%", background: "#C1624A", flexShrink: 0, display: "inline-block", marginTop: 3 }} />
                        {lang === "en" ? o.en : o.es}
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginTop: "1.25rem" }}>
                  {block.tags.map((t) => (
                    <span key={t.en} style={{ padding: "0.25rem 0.65rem", fontSize: "0.7rem", fontWeight: 500, letterSpacing: "0.04em", background: "#E5DDD4", color: "#4A4440", borderRadius: "1px" }}>
                      {lang === "en" ? t.en : t.es}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   PROCESS — GSAP line draw, stagger steps
   ══════════════════════════════════════════════════════════ */
const STEPS = [
  {
    num: "01",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=900&q=85",
    en: { title: "Think before we design.", text: "We ask questions first. Who are your customers? What do they need to believe before they buy? Good design answers those questions — it doesn't just look good." },
    es: { title: "Pensar antes de diseñar.", text: "Primero hacemos preguntas. ¿Quiénes son tus clientes? ¿Qué necesitan creer antes de comprar? El buen diseño responde esas preguntas — no solo se ve bien." },
  },
  {
    num: "02",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=900&q=85",
    en: { title: "Every thread has a purpose.", text: "Nothing goes into your site by accident. Every color, every line, every word earns its place. We don't add things because they're trendy — we add them because they work." },
    es: { title: "Cada hilo tiene un propósito.", text: "Nada entra en tu sitio por accidente. Cada color, cada línea, cada palabra se gana su lugar. No agregamos cosas porque están de moda — las agregamos porque funcionan." },
  },
  {
    num: "03",
    image: "https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?w=900&q=85",
    en: { title: "Co-create, don't just deliver.", text: "You know your business better than we do. We bring the strategy and craft; you bring the context. The best results come from working together." },
    es: { title: "Co-crear, no solo entregar.", text: "Tú conoces tu negocio mejor que nosotros. Nosotros aportamos la estrategia y el oficio; tú aportas el contexto. Los mejores resultados vienen de trabajar juntos." },
  },
  {
    num: "04",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&q=85",
    en: { title: "Build for humans, optimize for results.", text: "A site built for search engines but not for people won't convert. A site built for people but invisible on Google won't grow. We do both at once." },
    es: { title: "Construir para personas, optimizar para resultados.", text: "Un sitio construido para buscadores pero no para personas no convertirá. Un sitio para personas invisible en Google no crecerá. Hacemos ambas cosas a la vez." },
  },
  {
    num: "05",
    image: "/Principle 5.png",
    en: { title: "Craft takes time, and it's worth it.", text: "We don't rush. We don't cut corners. We take the time to get it right — because a site built well lasts for years and keeps paying back." },
    es: { title: "El oficio requiere tiempo, y vale la pena.", text: "No nos apresuramos. No tomamos atajos. Nos tomamos el tiempo para hacerlo bien — porque un sitio bien construido dura años y sigue dando resultados." },
  },
]

function Process({ lang }: { lang: Lang }) {
  const sectionRef = useRef<HTMLElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const imgRefs = useRef<(HTMLDivElement | null)[]>([])
  const stepRefs = useRef<(HTMLDivElement | null)[]>([])
  const dotRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    let cleanup: (() => void) | undefined
    import("gsap").then(async ({ gsap }) => {
      const { ScrollTrigger } = await import("gsap/ScrollTrigger")
      gsap.registerPlugin(ScrollTrigger)
      if (!sectionRef.current || !lineRef.current) return

      // Initial states — first step active
      imgRefs.current.forEach((el, i) => { if (el) gsap.set(el, { opacity: i === 0 ? 1 : 0 }) })
      stepRefs.current.forEach((el, i) => { if (el) gsap.set(el, { opacity: i === 0 ? 1 : 0.25 }) })
      dotRefs.current.forEach((el, i) => { if (el) gsap.set(el, { scale: i === 0 ? 1.4 : 1, backgroundColor: i === 0 ? "#C1624A" : "#B5A99A" }) })
      gsap.set(lineRef.current, { scaleY: 0, transformOrigin: "top center" })

      let currentStep = -1

      const trigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        pin: true,
        anticipatePin: 1,
        start: "top top",
        // Each step gets 100vh of scroll travel
        end: `+=${STEPS.length * 100}vh`,
        scrub: 0.6,
        onUpdate: (self) => {
          // Draw line proportionally
          if (lineRef.current) gsap.set(lineRef.current, { scaleY: self.progress })

          // Which step is active?
          const raw = self.progress * STEPS.length
          const activeIdx = Math.min(Math.floor(raw), STEPS.length - 1)
          if (activeIdx === currentStep) return
          currentStep = activeIdx

          imgRefs.current.forEach((el, i) => {
            if (!el) return
            gsap.to(el, { opacity: i === activeIdx ? 1 : 0, duration: 0.5, ease: "power2.inOut" })
          })
          stepRefs.current.forEach((el, i) => {
            if (!el) return
            gsap.to(el, { opacity: i === activeIdx ? 1 : 0.25, duration: 0.35, ease: "power2.out" })
          })
          dotRefs.current.forEach((el, i) => {
            if (!el) return
            gsap.to(el, {
              scale: i === activeIdx ? 1.4 : 1,
              backgroundColor: i === activeIdx ? "#C1624A" : "#B5A99A",
              duration: 0.3, ease: "power2.out",
            })
          })
        },
      })

      cleanup = () => trigger.kill()
    })
    return () => cleanup?.()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="process"
      style={{ background: "#F0EDE7", overflow: "hidden" }}
    >
      <div
        ref={innerRef}
        style={{
          height: "100vh", display: "flex", flexDirection: "column", justifyContent: "center",
          maxWidth: 1280, margin: "0 auto", padding: "0 clamp(1.25rem,5vw,5rem)",
        }}
      >
        {/* Header */}
        <div style={{ marginBottom: "clamp(2rem,4vw,3rem)" }}>
          <span className="wove-label" style={{ display: "block", marginBottom: "0.75rem" }}>
            <T en="How We Work" es="Cómo trabajamos" lang={lang} />
          </span>
          <h2 className="font-serif-display" style={{ fontSize: "clamp(2rem,4vw,3rem)", color: "#1C1917" }}>
            <T en="Five principles. Every project." es="Cinco principios. Cada proyecto." lang={lang} />
          </h2>
        </div>

        {/* Two columns */}
        <div className="process-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center" }}>

          {/* Left — all steps visible, active one highlighted */}
          <div style={{ position: "relative" }}>
            {/* Track */}
            <div style={{ position: "absolute", left: 19, top: 6, bottom: 6, width: 1, background: "#D8D0C7" }} />
            {/* Animated fill */}
            <div ref={lineRef} style={{ position: "absolute", left: 19, top: 6, bottom: 6, width: 1, background: "#C1624A", transformOrigin: "top center" }} />

            {STEPS.map((step, i) => (
              <div
                key={step.num}
                ref={(el) => { stepRefs.current[i] = el }}
                className="proc-step"
                style={{
                  display: "grid",
                  gridTemplateColumns: "40px 1fr",
                  gap: "0 1.5rem",
                  paddingBottom: i < STEPS.length - 1 ? "2rem" : 0,
                  transition: "opacity 300ms ease",
                }}
              >
                <div style={{ display: "flex", justifyContent: "center", paddingTop: "0.3rem", position: "relative", zIndex: 1 }}>
                  <div
                    ref={(el) => { dotRefs.current[i] = el }}
                    style={{ width: 10, height: 10, borderRadius: "50%", background: "#B5A99A", border: "2px solid #F0EDE7", flexShrink: 0 }}
                  />
                </div>
                <div>
                  <div style={{ display: "flex", alignItems: "baseline", gap: "0.6rem", marginBottom: "0.25rem" }}>
                    <span className="font-serif-display" style={{ fontSize: "0.8rem", color: "#B5A99A", flexShrink: 0 }}>{step.num}</span>
                    <h3 className="font-serif-display" style={{ fontSize: "clamp(1rem,1.6vw,1.2rem)", color: "#1C1917", lineHeight: 1.25 }}>
                      {lang === "en" ? step.en.title : step.es.title}
                    </h3>
                  </div>
                  <p style={{ color: "#7A6E64", fontSize: "0.875rem", lineHeight: 1.65 }}>
                    {lang === "en" ? step.en.text : step.es.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right — image panel */}
          <div className="hidden md:block" style={{ position: "relative", height: "55vh", borderRadius: "2px", overflow: "hidden", background: "#E5DDD4" }}>
            {STEPS.map((step, i) => (
              <div
                key={step.num}
                ref={(el) => { imgRefs.current[i] = el }}
                style={{ position: "absolute", inset: 0, opacity: 0 }}
              >
                <img
                  src={step.image}
                  alt={lang === "en" ? step.en.title : step.es.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <div style={{
                  position: "absolute", bottom: "1.25rem", left: "1.25rem",
                  background: "rgba(28,25,23,0.72)", backdropFilter: "blur(8px)",
                  padding: "0.45rem 0.85rem", borderRadius: "2px",
                  display: "flex", alignItems: "center", gap: "0.5rem",
                }}>
                  <span style={{ fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.1em", color: "#C1624A", textTransform: "uppercase" }}>{step.num}</span>
                  <span style={{ width: 1, height: 10, background: "rgba(255,255,255,0.2)" }} />
                  <span style={{ fontSize: "0.72rem", color: "#FAF8F5" }}>{lang === "en" ? step.en.title : step.es.title}</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   ABOUT — with editorial image + parallax
   ══════════════════════════════════════════════════════════ */
function About({ lang }: { lang: Lang }) {
  const imgRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    let cleanup: (() => void) | undefined
    import("gsap").then(async ({ gsap }) => {
      const { ScrollTrigger } = await import("gsap/ScrollTrigger")
      gsap.registerPlugin(ScrollTrigger)
      if (!imgRef.current) return
      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          if (imgRef.current) gsap.set(imgRef.current, { y: (self.progress - 0.5) * 60 })
        },
      })
      cleanup = () => st.kill()
    })
    return () => cleanup?.()
  }, [])

  return (
    <section ref={sectionRef} id="about" style={{ padding: "clamp(5rem,9vw,8rem) 0", background: "#FAF8F5" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 clamp(1.25rem,5vw,5rem)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "clamp(3rem,6vw,6rem)", alignItems: "center" }}>

          {/* Text */}
          <div>
            <div className="g-fade-up">
              <span className="wove-label" style={{ display: "block", marginBottom: "0.75rem" }}>
                <T en="About Woove" es="Sobre Woove" lang={lang} />
              </span>
              <p className="font-serif-display" style={{ fontSize: "clamp(1.5rem,3vw,2.25rem)", lineHeight: 1.3, color: "#1C1917", marginBottom: "1.5rem" }}>
                <T
                  en="Every element of your digital presence is a thread. We make sure they hold together."
                  es="Cada elemento de tu presencia digital es un hilo. Nos aseguramos de que se mantengan unidos."
                  lang={lang}
                />
              </p>
            </div>

            <div className="g-fade-up" style={{ color: "#7A6E64", fontSize: "1.0625rem", lineHeight: 1.8 }}>
              <p>
                <T
                  en="Woove is a digital agency built on a simple belief: design, UX, and SEO aren't separate services you bolt together at the end — they're a single system you design from the start."
                  es="Woove es una agencia digital construida sobre una creencia simple: el diseño, el UX y el SEO no son servicios separados — son un sistema único que se diseña desde el principio."
                  lang={lang}
                />
              </p>
              <p style={{ marginTop: "1rem" }}>
                <T
                  en="We work globally, remotely, with a small number of clients at a time — so every project gets real attention, not templated thinking."
                  es="Trabajamos globalmente, de forma remota, con un número reducido de clientes a la vez — para que cada proyecto reciba atención real, no pensamiento enlatado."
                  lang={lang}
                />
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginTop: "1.75rem" }}>
                {[
                  { en: "Strategy first. Always.", es: "Estrategia primero. Siempre." },
                  { en: "Warmth and directness, not decks and jargon.", es: "Calidez y claridad, no presentaciones y jerga." },
                  { en: "Integrated thinking, not siloed services.", es: "Pensamiento integrado, no servicios en silos." },
                  { en: "Craft that earns its cost.", es: "Un trabajo que justifica su precio." },
                ].map((v) => (
                  <div key={v.en} style={{ display: "flex", alignItems: "baseline", gap: "0.6rem", fontSize: "0.9375rem", color: "#4A4440" }}>
                    <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#C1624A", flexShrink: 0, display: "inline-block", marginTop: 2 }} />
                    {lang === "en" ? v.en : v.es}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Image with parallax */}
          <div className="g-fade-up" style={{ position: "relative", overflow: "hidden", borderRadius: "2px", aspectRatio: "4/5" }}>
            <div ref={imgRef} style={{ position: "absolute", inset: "-8% 0", willChange: "transform" }}>
              <img
                src="/About us.png"
                alt="Woove studio — thoughtful craft"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            {/* Terracotta accent bar */}
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "3px", background: "#C1624A" }} />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   CONTACT — dark, editorial
   ══════════════════════════════════════════════════════════ */
function Contact({ lang }: { lang: Lang }) {
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState(false)

  return (
    <section id="contact" style={{ padding: "clamp(5rem,9vw,8rem) 0", background: "#F0EDE7" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 clamp(1.25rem,5vw,5rem)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "clamp(3rem,6vw,6rem)", alignItems: "start" }}>

          {/* Left: copy */}
          <div className="g-fade-up">
            <span className="wove-label" style={{ display: "block", marginBottom: "0.75rem" }}>
              <T en="Start a project" es="Iniciar un proyecto" lang={lang} />
            </span>
            <h2 className="font-serif-display" style={{ fontSize: "clamp(2rem,4vw,3rem)", color: "#1C1917", lineHeight: 1.1, marginBottom: "1.25rem" }}>
              <T en="Let's build something together." es="Construyamos algo juntos." lang={lang} />
            </h2>
            <p style={{ color: "#7A6E64", fontSize: "1.0625rem", lineHeight: 1.7, marginBottom: "2.5rem" }}>
              <T
                en="Tell us about your project and we'll come back within 24 hours."
                es="Cuéntanos sobre tu proyecto y te responderemos en menos de 24 horas."
                lang={lang}
              />
            </p>

            {/* Contact details */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              {[
                { label: { en: "Email", es: "Correo" }, value: "hello@woove.studio", href: "mailto:hello@woove.studio" },
                { label: { en: "Response time", es: "Tiempo de respuesta" }, value: lang === "en" ? "Under 24 hours" : "Menos de 24 horas", href: null },
              ].map((item) => (
                <div key={item.label.en} style={{ paddingBottom: "1.25rem", borderBottom: "1px solid #E5DDD4" }}>
                  <span className="wove-label" style={{ display: "block", marginBottom: "0.25rem" }}>
                    {lang === "en" ? item.label.en : item.label.es}
                  </span>
                  {item.href ? (
                    <a href={item.href} style={{ fontSize: "0.9375rem", color: "#C1624A", textDecoration: "none" }}
                      onMouseEnter={(e) => (e.currentTarget.style.textDecoration = "underline")}
                      onMouseLeave={(e) => (e.currentTarget.style.textDecoration = "none")}
                    >{item.value}</a>
                  ) : (
                    <span style={{ fontSize: "0.9375rem", color: "#1C1917" }}>{item.value}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div className="g-fade-up">
            {submitted ? (
              <div style={{ padding: "2.5rem", background: "#fff", border: "1px solid #E5DDD4", borderRadius: "2px" }}>
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#C1624A", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1rem" }}>
                  <span style={{ color: "#fff", fontSize: "1.25rem" }}>✓</span>
                </div>
                <p className="font-serif-display" style={{ fontSize: "1.5rem", color: "#1C1917", marginBottom: "0.5rem" }}>
                  <T en="Message sent." es="Mensaje enviado." lang={lang} />
                </p>
                <p style={{ color: "#7A6E64" }}>
                  <T en="We'll be in touch within 24 hours." es="Te contactaremos en menos de 24 horas." lang={lang} />
                </p>
              </div>
            ) : (
              <form
                onSubmit={async (e) => {
                  e.preventDefault()
                  setSending(true)
                  setSendError(false)
                  const form = e.currentTarget
                  try {
                    const res = await fetch("/api/contact", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        name: (form.elements.namedItem("name") as HTMLInputElement).value,
                        email: (form.elements.namedItem("email") as HTMLInputElement).value,
                        website: (form.elements.namedItem("website") as HTMLInputElement).value,
                        service: (form.elements.namedItem("project-type") as HTMLSelectElement).value,
                        message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
                      }),
                    })
                    if (res.ok) { setSubmitted(true) } else { setSendError(true) }
                  } catch { setSendError(true) }
                  finally { setSending(false) }
                }}
                style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}
              >
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1.25rem" }}>
                  <Field id="name" label={lang === "en" ? "Name" : "Nombre"} required>
                    <input id="name" type="text" required autoComplete="name" placeholder="Alex Rivera" style={inputStyle} />
                  </Field>
                  <Field id="email" label={lang === "en" ? "Email" : "Correo"} required>
                    <input id="email" type="email" required autoComplete="email" placeholder="alex@example.com" style={inputStyle} />
                  </Field>
                </div>

                <Field id="website" label={lang === "en" ? "Website (optional)" : "Sitio web (opcional)"}>
                  <input id="website" type="url" autoComplete="url" placeholder="https://yoursite.com" style={inputStyle} />
                </Field>

                <Field id="project-type" label={lang === "en" ? "Service" : "Servicio"} required>
                  <select id="project-type" required defaultValue="" style={{ ...inputStyle, backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%237A6E64' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 1rem center", paddingRight: "2.5rem", appearance: "none" as const, cursor: "pointer" }}>
                    <option value="" disabled />
                    {lang === "en" ? (
                      <>
                        <option value="web">Website Design & Development</option>
                        <option value="ux">UX/UI Strategy & Audits</option>
                        <option value="seo">SEO & Organic Growth</option>
                        <option value="brand">Branding & Content Creation</option>
                        <option value="full">Full integrated project</option>
                        <option value="other">Not sure yet</option>
                      </>
                    ) : (
                      <>
                        <option value="web">Diseño y Desarrollo Web</option>
                        <option value="ux">Estrategia y Auditorías UX/UI</option>
                        <option value="seo">SEO y Crecimiento Orgánico</option>
                        <option value="brand">Branding y Creación de Contenido</option>
                        <option value="full">Proyecto integral</option>
                        <option value="other">Aún no estoy seguro</option>
                      </>
                    )}
                  </select>
                </Field>

                <Field id="message" label={lang === "en" ? "Tell us about your project" : "Cuéntanos sobre tu proyecto"} required>
                  <textarea id="message" required rows={5} placeholder={lang === "en" ? "What are you working on? What's not working? What would success look like?" : "¿En qué estás trabajando? ¿Qué no está funcionando? ¿Cómo se vería el éxito?"} style={{ ...inputStyle, resize: "vertical", lineHeight: 1.6 }} />
                </Field>

                <div>
                  <button
                    type="submit"
                    disabled={sending}
                    style={{
                      display: "inline-flex", alignItems: "center", justifyContent: "center",
                      padding: "0.85rem 2rem", background: sending ? "#B5A99A" : "#C1624A", color: "#fff",
                      fontSize: "0.875rem", fontWeight: 500, border: "none",
                      borderRadius: "2px", cursor: sending ? "not-allowed" : "pointer", transition: "background 200ms ease",
                    }}
                    onMouseEnter={(e) => { if (!sending) e.currentTarget.style.background = "#A85239" }}
                    onMouseLeave={(e) => { if (!sending) e.currentTarget.style.background = "#C1624A" }}
                  >
                    {sending
                      ? <T en="Sending…" es="Enviando…" lang={lang} />
                      : <T en="Send it over →" es="Enviar mensaje →" lang={lang} />
                    }
                  </button>
                  {sendError && (
                    <p style={{ marginTop: "0.75rem", fontSize: "0.8125rem", color: "#C1624A" }}>
                      <T en="Something went wrong. Please try again or email us directly." es="Algo salió mal. Intenta de nuevo o escríbenos directamente." lang={lang} />
                    </p>
                  )}
                  {!sendError && (
                    <p style={{ marginTop: "0.75rem", fontSize: "0.8125rem", color: "#7A6E64", fontStyle: "italic" }}>
                      <T en="No decks, no sales calls. Just a conversation." es="Sin presentaciones, sin llamadas de ventas. Solo una conversación." lang={lang} />
                    </p>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

const inputStyle: React.CSSProperties = {
  width: "100%", padding: "0.75rem 1rem",
  fontFamily: "inherit", fontSize: "0.9375rem", color: "#1C1917",
  background: "#fff", border: "1px solid #E5DDD4",
  borderRadius: "2px", outline: "none",
}

function Field({ id, label, required, children }: { id: string; label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
      <label htmlFor={id} style={{ fontSize: "0.8125rem", fontWeight: 500, letterSpacing: "0.03em", color: "#4A4440" }}>
        {label}{required && <span style={{ color: "#C1624A", marginLeft: "0.2rem" }}>*</span>}
      </label>
      {children}
    </div>
  )
}

/* ══════════════════════════════════════════════════════════
   FOOTER
   ══════════════════════════════════════════════════════════ */
function Footer({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const footerLinks = [
    { href: "#services", en: "What We Do", es: "Lo que hacemos" },
    { href: "#clients", en: "Who We Work With", es: "Con quién trabajamos" },
    { href: "#process", en: "How We Work", es: "Cómo trabajamos" },
    { href: "#about", en: "About Woove", es: "Sobre Woove" },
    { href: "#contact", en: "Start a Project", es: "Iniciar un proyecto" },
  ]

  return (
    <footer className="g-fade-up" style={{ background: "#1C1917", color: "#B5A99A", padding: "clamp(3rem,5vw,5rem) 0 2rem" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 clamp(1.25rem,5vw,5rem)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "3rem", marginBottom: "3rem", paddingBottom: "3rem", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          <div>
            <a href="#" style={{ display: "flex", alignItems: "center", gap: "0.2rem", marginBottom: "0.75rem", textDecoration: "none" }} aria-label="Woove home">
              <span className="font-serif-display" style={{ fontSize: "1.75rem", color: "#fff" }}>Woove</span>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#C1624A", display: "inline-block", marginTop: 3, flexShrink: 0 }} aria-hidden="true" />
            </a>
            <p style={{ fontSize: "0.875rem", maxWidth: 200, lineHeight: 1.6 }}>
              <T en="Thoughtfully built. Strategically grown." es="Construido con intención. Crecimiento con estrategia." lang={lang} />
            </p>
          </div>

          <nav aria-label="Footer navigation" style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {footerLinks.map((l) => (
              <a key={l.href} href={l.href} style={{ fontSize: "0.875rem", color: "#B5A99A", textDecoration: "none", transition: "color 200ms ease" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#B5A99A")}
              >
                <T en={l.en} es={l.es} lang={lang} />
              </a>
            ))}
          </nav>

          <div>
            <p className="wove-label" style={{ color: "#4A4440", marginBottom: "1rem" }}>
              <T en="Services" es="Servicios" lang={lang} />
            </p>
            <nav style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {SERVICES.map((s) => (
                <a
                  key={s.id}
                  href="#services"
                  style={{ fontSize: "0.875rem", color: "#B5A99A", textDecoration: "none", transition: "color 200ms ease" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#B5A99A")}
                >
                  {lang === "en" ? s.en.title : s.es.title}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <p className="wove-label" style={{ color: "#4A4440", marginBottom: "1rem" }}>
              <T en="Connect" es="Conectar" lang={lang} />
            </p>
            <nav style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: "0.875rem", color: "#B5A99A", textDecoration: "none", transition: "color 200ms" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#B5A99A")}
              >
                LinkedIn
              </a>
              <a
                href="mailto:hello@woove.studio"
                style={{ fontSize: "0.875rem", color: "#B5A99A", textDecoration: "none", transition: "color 200ms" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#B5A99A")}
              >
                <T en="Email us" es="Escríbenos" lang={lang} />
              </a>
            </nav>
          </div>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "1rem" }}>
          <p style={{ fontSize: "0.8125rem", color: "#4A4440" }}>
            © 2025 Woove. <T en="Thoughtfully built." es="Construido con intención." lang={lang} />
          </p>
          <LangToggle lang={lang} setLang={setLang} dark={true} />
        </div>
      </div>
    </footer>
  )
}

/* ══════════════════════════════════════════════════════════
   ROOT
   ══════════════════════════════════════════════════════════ */
export default function WoveSite() {
  const [lang, setLang] = useState<Lang>("en")
  const [activeService, setActiveService] = useState<ServiceId | null>(null)

  // Read language from cookie set by middleware (Vercel geo detection)
  useEffect(() => {
    const match = document.cookie.match(/(?:^|;\s*)wv-lang=([^;]+)/)
    const cookieLang = match?.[1]
    if (cookieLang === "es" || cookieLang === "en") setLang(cookieLang)
  }, [])

  // Persist manual language toggle back to cookie
  const handleSetLang = (l: Lang) => {
    document.cookie = `wv-lang=${l}; path=/; max-age=${60 * 60 * 24 * 30}; samesite=lax`
    setLang(l)
  }

  // Global GSAP scroll animations
  useEffect(() => {
    let cleanup: (() => void) | undefined

    import("gsap").then(async ({ gsap }) => {
      const { ScrollTrigger } = await import("gsap/ScrollTrigger")
      gsap.registerPlugin(ScrollTrigger)

      // Fade-up elements
      const fadeEls = document.querySelectorAll<HTMLElement>(".g-fade-up")
      fadeEls.forEach((el) => {
        gsap.fromTo(el,
          { opacity: 0, y: 48 },
          {
            opacity: 1, y: 0, duration: 0.9, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 86%", toggleActions: "play none none none" },
          }
        )
      })

      // Stagger groups
      const staggerGroups = document.querySelectorAll<HTMLElement>(".g-stagger")
      staggerGroups.forEach((parent) => {
        const items = parent.querySelectorAll<HTMLElement>(".g-stagger-item")
        gsap.fromTo(items,
          { opacity: 0, y: 40 },
          {
            opacity: 1, y: 0, duration: 0.75, ease: "power3.out", stagger: 0.1,
            scrollTrigger: { trigger: parent, start: "top 82%", toggleActions: "play none none none" },
          }
        )
      })

      cleanup = () => ScrollTrigger.getAll().forEach((t) => t.kill())
    })

    return () => cleanup?.()
  }, [])

  return (
    <>
      <Nav lang={lang} setLang={handleSetLang} onOpenService={setActiveService} />
      <main>
        <Hero lang={lang} />
        <MarqueeTicker lang={lang} />
        <Services lang={lang} onOpenService={setActiveService} />
        <Clients lang={lang} />
        <Process lang={lang} />
        <About lang={lang} />
        <Contact lang={lang} />
      </main>
      <Footer lang={lang} setLang={handleSetLang} />
      <ServiceDetailPanel activeId={activeService} lang={lang} onClose={() => setActiveService(null)} />
    </>
  )
}

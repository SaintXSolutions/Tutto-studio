"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import GoogleReviewsSection from "./components/GoogleReviewsSection";
import LetterDrop from "./components/LetterDrop";
import { services, whatsapp } from "./data/services";

const instagram = "https://www.instagram.com/tutto_studioautomotivo/";
const googleMaps = "https://maps.app.goo.gl/jrEi1SxbWZD7DHAf6";
const siteUrl = "https://tuttostudioautomotivo.com.br";

// Dados estruturados locais: refletem somente informações exibidas e
// confirmadas no site. Avaliações e AggregateRating ficam propositalmente de
// fora para não caracterizar marcação de autoavaliação.
const localBusinessSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["AutomotiveBusiness", "LocalBusiness"],
      "@id": `${siteUrl}/#localbusiness`,
      name: "Tutto Studio Automotivo",
      legalName: "Tutto Studio Automotivo",
      url: siteUrl,
      logo: `${siteUrl}/assets/tutto-mark-transparent.png`,
      image: [
        `${siteUrl}/assets/tutto-fachada-nova.png`,
        `${siteUrl}/assets/qualidade-na-entrega.png`,
        `${siteUrl}/assets/ai-hero-supercar.webp`,
      ],
      description: "Estética automotiva premium em Icaraí, Niterói, com lavagem detalhada, polimento técnico, vitrificação, higienização interna, insulfilm e tratamentos automotivos.",
      telephone: "+5521990140518",
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Rua Ministro Otávio Kelly, 568",
        addressLocality: "Niterói",
        addressRegion: "RJ",
        postalCode: "24220-170",
        addressCountry: "BR",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: -22.9080556,
        longitude: -43.0997222,
      },
      areaServed: {
        "@type": "City",
        name: "Niterói",
        containedInPlace: { "@type": "State", name: "Rio de Janeiro" },
      },
      sameAs: [instagram, googleMaps],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Catálogo de serviços Tutto Studio Automotivo",
        itemListElement: services.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.title,
            description: service.description,
            provider: { "@id": `${siteUrl}/#localbusiness` },
            areaServed: { "@type": "City", name: "Niterói" },
          },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Tutto Studio Automotivo",
      inLanguage: "pt-BR",
      publisher: { "@id": `${siteUrl}/#localbusiness` },
    },
  ],
};

function WhatsAppButton({ label = "AGENDAR PELO WHATSAPP", className = "" }) {
  return <a className={`cta ${className}`} href={whatsapp} target="_blank" rel="noreferrer">{label} <span aria-hidden>↗</span></a>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeComparison, setActiveComparison] = useState(null);
  const comparisonReturnFocus = useRef(null);
  const comparisonCloseButton = useRef(null);
  const nav = [
    { label: "Início", href: "#inicio" },
    { label: "Por que a Tutto?", href: "#porque-tutto" },
    { label: "Avaliações", href: "#avaliacoes" },
    { label: "Sobre a Tutto", href: "/sobre" },
    { label: "Dúvidas", href: "#duvidas" },
  ];
  const jump = () => {
    setMenuOpen(false);
    setServicesOpen(false);
  };
  const openComparison = (event, image, alt, label) => {
    comparisonReturnFocus.current = event.currentTarget;
    setActiveComparison({ src: `/assets/${image}`, alt, label });
  };
  const openComparisonPair = (event, service) => {
    comparisonReturnFocus.current = event.currentTarget;
    setActiveComparison({
      alt: `${service.title}: carro e motocicleta`,
      label: `${service.title} · CARRO E MOTO`,
      images: [
        { src: `/assets/${service.image}`, alt: `${service.title} realizado em um carro`, label: "CARRO" },
        { src: `/assets/${service.motorcycleImage}`, alt: `${service.title} realizado em uma motocicleta`, label: "MOTO" },
      ],
    });
  };

  useEffect(() => {
    const updateScrollState = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setHeaderScrolled(window.scrollY > 24);
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0);
    };
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  useEffect(() => {
    if (!activeComparison) {
      const trigger = comparisonReturnFocus.current;
      if (trigger) {
        window.requestAnimationFrame(() => trigger.isConnected && trigger.focus({ preventScroll: true }));
        comparisonReturnFocus.current = null;
      }
      return undefined;
    }

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setActiveComparison(null);
      if (event.key === "Tab") {
        const dialog = comparisonCloseButton.current?.parentElement;
        const controls = dialog?.querySelectorAll("button, video[controls]");
        const first = controls?.[0];
        const last = controls?.[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    window.requestAnimationFrame(() => comparisonCloseButton.current?.focus());
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [activeComparison]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeMenu = () => { setMenuOpen(false); setServicesOpen(false); };
    const onKeyDown = (event) => {
      if (event.key === "Escape") { closeMenu(); menuButtonRef.current?.focus(); }
    };
    const onPointerDown = (event) => {
      if (event.target instanceof Element && !event.target.closest(".nav-shell")) closeMenu();
    };
    const desktop = window.matchMedia("(min-width: 1101px)");
    const onResize = () => { if (desktop.matches) closeMenu(); };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    desktop.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      desktop.removeEventListener("change", onResize);
    };
  }, [menuOpen]);

  return <main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema).replace(/</g, "\\u003c") }} />
    <div className="site-progress" role="progressbar" aria-label="Progresso da página" aria-valuemin="0" aria-valuemax="100" aria-valuenow={Math.round(scrollProgress * 100)}><span style={{ transform: `scaleX(${scrollProgress})` }} /></div>
    <header className={`nav-shell${headerScrolled ? " is-scrolled" : ""}`}>
      <a className="brand brand-lockup" href="#inicio" aria-label="Tutto Studio Automotivo — início"><Image src="/assets/tutto-logo-transparent.png" alt="Tutto Studio Automotivo" width={220} height={74} priority /></a>
      <nav id="primary-navigation" className={menuOpen ? "nav open" : "nav"} aria-label="Navegação principal">
        <a onClick={jump} href="#inicio">Início</a>
        <div className={`nav-services${servicesOpen ? " is-open" : ""}`}>
          <button type="button" onClick={() => setServicesOpen((open) => !open)} aria-expanded={servicesOpen} aria-controls="services-navigation">Serviços <span aria-hidden="true">⌄</span></button>
          <div id="services-navigation" className="services-menu" aria-label="Serviços da Tutto">
            {services.map((service) => <Link key={service.slug} onClick={jump} href={`/servicos/${service.slug}`}>{service.menuLabel}</Link>)}
          </div>
        </div>
        {nav.slice(1).map((item) => item.href.startsWith("/") ? <Link onClick={jump} key={item.label} href={item.href}>{item.label}</Link> : <a onClick={jump} key={item.label} href={item.href}>{item.label}</a>)}
      </nav>
      <div className="nav-tools"><WhatsAppButton label="AGENDAR PELO WHATSAPP" className="nav-cta" /></div>
      <button ref={menuButtonRef} type="button" className="menu-button" aria-controls="primary-navigation" aria-expanded={menuOpen} aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} onClick={() => { setServicesOpen(false); setMenuOpen((open) => !open); }}>{menuOpen ? "×" : "☰"}</button>
    </header>

    <section id="inicio" className="hero section-pad red-rail">
      <Image src="/assets/ai-hero-supercar.webp" alt="Carro esportivo preto no studio automotivo" fill priority sizes="100vw" className="hero-image" />
      <div className="hero-shade" />
      <div className="hero-content wrap">
        <p className="eyebrow hero-eyebrow">ESTÉTICA AUTOMOTIVA PREMIUM <span>•</span> RUA MINISTRO OTÁVIO KELLY, 568 · ICARAÍ, NITERÓI <strong className="hero-rating"><i>★★★★★</i> 5,0 NO GOOGLE · 43 AVALIAÇÕES</strong></p>
        <h1><span>ESTÉTICA</span><span>AUTOMOTIVA</span><em>PREMIUM</em><span className="hero-subline">EM ICARAÍ, NITERÓI</span></h1>
        <p className="hero-copy">Lavagem detalhada, polimento técnico, vitrificação, higienização interna, insulfilm e tratamentos automotivos para cuidar, proteger e valorizar seu veículo.</p>
        <p className="hero-brand">SEU CARRO MERECE MAIS DO QUE UMA SIMPLES LAVAGEM.</p>
        <div className="hero-actions"><WhatsAppButton /><Link className="studio-link" href="/sobre">CONHECER O STUDIO <span>↓</span></Link></div>
      </div>
    </section>

    <section className="wrap split section-pad red-rail" id="manifesto">
      <div className="manifesto-copy"><p className="eyebrow gold">PADRÃO TUTTO</p><h2 className="manifesto-title"><span><LetterDrop>NÃO É SÓ</LetterDrop></span><span><LetterDrop>LIMPAR UM</LetterDrop></span><span><LetterDrop>CARRO.</LetterDrop></span><em><LetterDrop>É CUIDAR</LetterDrop></em><em><LetterDrop>DE CADA</LetterDrop></em><em><LetterDrop>DETALHE.</LetterDrop></em></h2><div className="split-copy"><p>Na Tutto, estética automotiva vai além de aparência. Cada etapa é conduzida com técnica, produtos validados, um compromisso claro: entregar um resultado que valorize o seu veículo e supere suas expectativas.</p><div className="tags"><span>PRECISÃO</span><span>PROTEÇÃO</span><span>ACABAMENTO</span><span>CUIDADO</span></div></div></div>
      <figure className="manifesto-image"><Image src="/assets/ai-roda-carbono.webp" alt="Detalhe de acabamento automotivo da Tutto" width={960} height={720} /></figure>
    </section>

    <section id="servicos" className="dark-section section-pad red-rail">
      <div className="wrap catalog-shell">
        <div className="catalog-heading">
          <p className="eyebrow gold">CATÁLOGO DE SERVIÇOS</p>
          <div className="catalog-heading-content">
            <h2><LetterDrop>EXCELÊNCIA EM </LetterDrop><em><LetterDrop>CADA DETALHE.</LetterDrop></em></h2>
            <p className="catalog-heading-copy">Na Tutto Studio Automotivo, cada serviço é realizado com profissionalismo, produtos de alta performance e atenção aos mínimos detalhes, garantindo mais beleza, proteção e valorização para o seu veículo.</p>
          </div>
        </div>
        <div className="service-dashboard" aria-label="Catálogo de serviços da Tutto Studio Automotivo">
          {services.map((service) => <article className={`service-card${service.motorcycleImage ? " service-card-dual" : ""}`} key={service.title}>
            {service.motorcycleImage ? <div className="service-card-visual-pair" aria-label={`${service.title}: carro e motocicleta`}>
              <button type="button" className="service-card-visual-button" onClick={(event) => openComparisonPair(event, service)} aria-label={`Abrir fotos de carro e motocicleta — ${service.title}`}>
                <Image src={`/assets/${service.image}`} alt="" fill sizes="(max-width: 760px) 45vw, 18vw" className="service-card-visual-image" />
                <span>CARRO</span>
              </button>
              <button type="button" className="service-card-visual-button" onClick={(event) => openComparisonPair(event, service)} aria-label={`Abrir fotos de carro e motocicleta — ${service.title}`}>
                <Image src={`/assets/${service.motorcycleImage}`} alt="" fill sizes="(max-width: 760px) 45vw, 18vw" className="service-card-visual-image" />
                <span>MOTO</span>
              </button>
            </div> : <Image src={`/assets/${service.image}`} alt={service.title} width={220} height={260} className="service-card-image" />}
            <div className="service-card-shade" />
            <div className="service-card-content">
              <span className="service-card-number">{service.number}</span>
              <h3 className={service.number === "09" ? "long-service-title" : ""}><LetterDrop>{service.title}</LetterDrop></h3>
              <p>{service.description}</p>
              <strong className="service-price">{service.startingPrice}</strong>
              <ul aria-label={`Benefícios de ${service.title}`}>{service.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}</ul>
              <Link href={`/servicos/${service.slug}`} className="service-card-action">VER SERVIÇO <span aria-hidden="true">↗</span></Link>
            </div>
          </article>)}
        </div>
        <p className="catalog-price-note">Serviços de correção e proteção: <strong>avaliação personalizada.</strong></p>
      </div>
    </section>

    <section id="porque-tutto" className="why-tutto section-pad red-rail">
      <div className="wrap">
        <div className="why-heading">
          <p className="eyebrow gold">POR QUE ESCOLHER A TUTTO?</p>
          <h2>UM PADRÃO CLARO<br /><em>EM CADA ETAPA.</em></h2>
          <p>Mais do que executar um serviço, a Tutto cuida da escolha, do processo e da entrega do seu veículo.</p>
        </div>
        <div className="why-grid">
          {[
            ["Atendimento consultivo", "Antes de indicar um serviço, avaliamos a necessidade do veículo."],
            ["Produtos profissionais", "Produtos selecionados de acordo com cada superfície e procedimento."],
            ["Processo técnico", "Cada serviço segue uma sequência padronizada de execução."],
            ["Acabamento premium", "A entrega é conferida antes da liberação do veículo."],
            ["Localização", "Estamos em Icaraí, Niterói, com fácil acesso para cuidar do seu veículo."],
            ["Transparência", "Você sabe o que será realizado no seu veículo antes do serviço."],
          ].map(([title, description], index) => <article key={title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{description}</p></article>)}
        </div>
      </div>
    </section>

    <section id="experiencia" className="journey red-rail"><div className="wrap journey-heading"><p className="eyebrow">EXPERIÊNCIA TUTTO</p><h2><span><LetterDrop>DO PRIMEIRO</LetterDrop></span><span><LetterDrop>CONTATO</LetterDrop></span><em><LetterDrop>AO ÚLTIMO</LetterDrop></em><em><LetterDrop>DETALHE.</LetterDrop></em></h2></div><div className="journey-steps"><div className="wrap journey-steps-grid"><article><span>01</span><h3>FALE COM A TUTTO</h3><p>Conte para a gente o que o seu carro precisa.</p></article><article><span>02</span><h3>ESCOLHA O SERVIÇO</h3><p>Receba orientação e consulte a disponibilidade.</p></article><article><span>03</span><h3>DEIXE SEU CARRO CONOSCO</h3><p>O veículo recebe atenção em nosso studio em Icaraí.</p></article><article><span>04</span><h3>APROVEITE O RESULTADO</h3><p>Veja de perto o acabamento e o cuidado em cada detalhe.</p></article></div></div></section>

    <section id="antes-depois" className="before-after section-pad red-rail">
      <div className="wrap">
        <div className="before-after-heading">
          <p className="eyebrow gold">ANTES &amp; DEPOIS</p>
          <h2>RESULTADOS QUE<br /><em>FALAM POR SI.</em></h2>
          <p>Confira fotos e vídeos reais dos serviços realizados na Tutto.</p>
        </div>
        <div className="before-after-grid">
          {[
            { title: "Lavagem detalhada", video: "lavagem-detalhada-real.mp4", poster: "qualidade-na-entrega.png", comparisonDetail: "Lavagem detalhada real" },
            { title: "Polimento", image: "polimento-antes-depois-real.png", comparisonDetail: "Antes e depois real do polimento" },
            { title: "Higienização de banco", image: "banco-comparativo-original.jpg", comparisonDetail: "Higienização interna real" },
            { title: "Restauração de faróis", before: "restauracao-farois-processo-real.png", after: "restauracao-farois-antes-real.png", comparisonDetail: "Restauração real dos faróis" },
            { title: "Cristalização dos vidros", video: "cristalizacao-vidros-real.mp4", poster: "qualidade-na-entrega.png", comparisonDetail: "Acabamento real da cristalização" },
            { title: "Lavagem de motor", image: "motor-comparativo-original.jpg", comparisonDetail: "Limpeza técnica real do cofre do motor" },
          ].map(({ title, image, video, poster, before, after, comparisonDetail }) => <article key={title} className={video ? "before-after-video-card" : before ? "before-after-compare-card" : ""}>
            {video ? <button type="button" className="before-after-image-button before-after-video-button" onClick={(event) => { comparisonReturnFocus.current = event.currentTarget; setActiveComparison({ video: `/assets/${video}`, alt: title, label: title }); }} aria-label={`Reproduzir vídeo de ${title}`}><Image src={`/assets/${poster}`} alt={title} fill sizes="(max-width: 760px) 82vw, 23vw" /><span className="video-play-icon" aria-hidden="true">▶</span><span className="video-play-label" aria-hidden="true">ASSISTIR VÍDEO</span></button> : before ? <div className="before-after-compare" aria-label={`Comparativo de ${title}: antes e depois`}>
              <figure><button type="button" onClick={(event) => openComparison(event, before, `${title} antes do serviço`, "ANTES · IMAGEM COMPLETA")} aria-label={`Abrir imagem completa antes de ${title}`}><Image src={`/assets/${before}`} alt={`${title} antes do serviço`} fill sizes="(max-width: 760px) 50vw, 20vw" /></button><figcaption>ANTES</figcaption></figure>
              <figure><button type="button" onClick={(event) => openComparison(event, after, `${title} depois do serviço`, "DEPOIS · IMAGEM COMPLETA")} aria-label={`Abrir imagem completa depois de ${title}`}><Image src={`/assets/${after}`} alt={`${title} depois do serviço`} fill sizes="(max-width: 760px) 50vw, 20vw" /></button><figcaption>DEPOIS</figcaption></figure>
            </div> : <button type="button" className="before-after-image-button" onClick={(event) => openComparison(event, image, `Resultado de ${title} na Tutto Studio Automotivo`, "IMAGEM COMPLETA")} aria-label={`Abrir imagem completa de ${title}`}><Image src={`/assets/${image}`} alt={`Resultado de ${title} na Tutto Studio Automotivo`} width={680} height={460} /></button>}
            <div className="before-after-shade" />
            <div className="before-after-card-copy"><span>ANTES → DEPOIS</span><h3>{title}</h3><p>{comparisonDetail ?? "Vídeo real em breve"}</p></div>
          </article>)}
        </div>
      </div>
    </section>

    <GoogleReviewsSection variant="white" />

    <section id="sobre" className="about section-pad red-rail"><Image src="/assets/qualidade-na-entrega.png" alt="Tutto Studio Automotivo e carro com acabamento premium" fill sizes="100vw" className="about-image" /><div className="about-shade" /><div className="wrap about-grid"><div className="about-copy"><p className="eyebrow gold">SOBRE A TUTTO</p><h2><LetterDrop>ESTÉTICA</LetterDrop><LetterDrop>AUTOMOTIVA</LetterDrop><em><LetterDrop>EM OUTRO</LetterDrop><LetterDrop>NÍVEL.</LetterDrop></em></h2><p>A TUTTO Studio Automotivo nasceu em Icaraí, Niterói, com uma proposta simples: elevar o padrão do cuidado automotivo.</p><div className="about-pillars"><span>Nossa filosofia</span><span>Nosso processo</span><span>Nossa estrutura</span><span>Nossa equipe</span><span>Produtos e tecnologias</span><span>Como cuidamos do veículo</span></div><Link className="about-page-link" href="/sobre">CONHEÇA A TUTTO <span aria-hidden="true">↗</span></Link></div></div></section>

    <section className="next-result section-pad red-rail"><Image src="/assets/ai-esportivo-vermelho.webp" alt="Carro esportivo vermelho com acabamento premium" fill sizes="100vw" className="next-result-image" /><div className="next-result-shade" /><div className="wrap next-result-content"><p className="eyebrow">SEU PRÓXIMO RESULTADO COMEÇA AQUI</p><h2><LetterDrop>PRONTO</LetterDrop><LetterDrop>PARA VER</LetterDrop><LetterDrop>SEU CARRO</LetterDrop><em><LetterDrop>DE OUTRO</LetterDrop><LetterDrop>JEITO?</LetterDrop></em></h2><p>Fale com nossa equipe e descubra o tratamento ideal para o seu veículo.</p><WhatsAppButton /></div></section>

    <section id="localizacao" className="location section-pad"><div className="wrap location-grid"><div className="location-info"><p className="eyebrow gold">ONDE ESTAMOS</p><h2><LetterDrop>TUTTO </LetterDrop><em><LetterDrop>ICARAÍ.</LetterDrop></em></h2><p className="address">R. Min. Otávio Kelly, 568<br />Icaraí<br />Niterói — RJ<br />24220-170</p><p className="location-note">Consulte os horários disponíveis pelo WhatsApp.</p><div className="location-actions"><a className="outline-link" href={googleMaps} target="_blank" rel="noreferrer">COMO CHEGAR ↗</a><a className="text-link" href={whatsapp} target="_blank" rel="noreferrer">CHAMAR NO WHATSAPP ↗</a></div></div><div className="map-frame"><iframe title="Mapa da Tutto Studio Automotivo em Icaraí" src="https://www.google.com/maps?q=R.%20Min.%20Ot%C3%A1vio%20Kelly%2C%20568%2C%20Icara%C3%AD%2C%20Niter%C3%B3i%20RJ&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /><span className="map-label" aria-hidden="true">TUTTO · ICARAÍ</span></div></div></section>

    <section id="duvidas" className="faq section-pad red-rail">
      <div className="wrap faq-layout">
        <div><p className="eyebrow gold">DÚVIDAS FREQUENTES</p><h2>TUDO CLARO<br /><em>ANTES DE AGENDAR.</em></h2><p>Se sua dúvida não estiver aqui, fale com a equipe pelo WhatsApp.</p><WhatsAppButton label="TIRAR UMA DÚVIDA" /></div>
        <div className="faq-list">
          {[
            ["Qual a diferença entre lavagem tradicional e lavagem detalhada?", "A lavagem tradicional é voltada à manutenção e apresentação do veículo. A detalhada aprofunda o cuidado em áreas, acabamentos e detalhes, conforme a avaliação."],
            ["Quanto tempo demora uma lavagem detalhada?", "O tempo varia conforme o porte, o estado do veículo e os itens incluídos. A equipe confirma a previsão no agendamento."],
            ["A TUTTO trabalha com carros importados?", "Sim. Cada veículo recebe avaliação para que os materiais e o processo sejam adequados às suas características."],
            ["Vocês fazem lavagem de motor?", "Sim. A lavagem de motor é feita após avaliação, com atenção aos componentes e às áreas sensíveis do cofre."],
            ["A vitrificação protege contra riscos?", "A vitrificação auxilia na proteção e na manutenção da pintura, mas não torna o veículo imune a riscos ou impactos."],
            ["Quanto tempo dura a vitrificação?", "A durabilidade depende do produto, da preparação da superfície, do uso e dos cuidados de manutenção. A orientação é dada conforme o caso."],
            ["Polimento remove todos os riscos?", "Nem todos. O resultado depende da profundidade e do tipo de marca; a Tutto avalia o que é seguro corrigir."],
            ["É necessário agendamento?", "Sim. Assim conseguimos reservar o tempo correto e preparar o atendimento para o seu veículo."],
            ["Onde fica a TUTTO em Icaraí?", "A Tutto fica na Rua Ministro Otávio Kelly, 568, Icaraí, Niterói — RJ."],
            ["Vocês atendem SUVs?", "Sim. SUVs e outros portes de veículos são avaliados para definir o atendimento adequado."],
            ["Vocês atendem motocicletas?", "Fale com a equipe pelo WhatsApp para confirmar a disponibilidade e o tipo de atendimento para sua motocicleta."],
            ["Posso deixar o veículo durante o dia?", "A disponibilidade é alinhada no agendamento, conforme o serviço escolhido e o prazo estimado."],
          ].map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}
        </div>
      </div>
    </section>

    <footer className="footer"><div className="wrap footer-grid"><a className="brand brand-lockup" href="#inicio"><Image src="/assets/tutto-logo-transparent.png" alt="Tutto Studio Automotivo" width={170} height={57} /></a><p>ESTÉTICA AUTOMOTIVA PREMIUM<br />RUA MINISTRO OTÁVIO KELLY, 568<br />ICARAÍ · NITERÓI — RJ</p><div><a href={instagram} target="_blank" rel="noreferrer">INSTAGRAM ↗</a><a href={whatsapp} target="_blank" rel="noreferrer">WHATSAPP ↗</a></div><p>© 2026 TUTTO STUDIO AUTOMOTIVO</p></div></footer>
    {activeComparison && <div className="comparison-modal" role="dialog" aria-modal="true" aria-label={`Mídia ampliada: ${activeComparison.alt}`} onClick={() => setActiveComparison(null)}><button ref={comparisonCloseButton} type="button" className="comparison-modal-close" aria-label="Fechar mídia ampliada" onClick={() => setActiveComparison(null)}>×</button><div className={`comparison-modal-content${activeComparison.images ? " comparison-modal-pair" : ""}`} onClick={(event) => event.stopPropagation()}><span>{activeComparison.label}</span>{activeComparison.video ? <video className="comparison-modal-video" src={activeComparison.video} controls autoPlay playsInline aria-label={activeComparison.alt} /> : activeComparison.images ? <div className="comparison-modal-pair-images">{activeComparison.images.map((image) => <figure key={image.label}><Image src={image.src} alt={image.alt} width={1200} height={1600} sizes="(max-width: 760px) 48vw, 46vw" priority /><figcaption>{image.label}</figcaption></figure>)}</div> : <Image src={activeComparison.src} alt={activeComparison.alt} width={1600} height={1200} sizes="95vw" priority />}</div></div>}
    <aside className="social-floats" aria-label="Atalhos de contato"><a className="social-float instagram-float" href={instagram} target="_blank" rel="noreferrer" aria-label="Instagram da Tutto Studio"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="17.5" cy="6.5" r="1.1"/></svg></a><a className="social-float whatsapp-float" href={whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp da Tutto Studio"><svg viewBox="0 0 448 512" aria-hidden="true"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-156.9zM223.9 438.7c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.6-138c-5.6-2.8-33.2-16.4-38.4-18.2-5.1-1.9-8.8-2.8-12.5 2.8s-14.4 18.2-17.7 22c-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3s19.9 53.7 22.6 57.4c2.8 3.7 39.1 59.7 94.8 83.8 13.2 5.7 23.5 9.1 31.5 11.6 13.2 4.2 25.2 3.6 34.7 2.2 10.6-1.6 33.2-13.6 37.9-26.8 4.7-13.2 4.7-24.5 3.3-26.8-1.4-2.5-5.1-3.9-10.6-6.6z"/></svg></a></aside>
  </main>;
}





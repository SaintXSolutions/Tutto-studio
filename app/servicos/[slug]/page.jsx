import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { serviceFaqs, services, whatsapp } from "../../data/services";

import imageDimensions from "../../data/image-dimensions.json";

function ServicePhoto({ image, alt, priority = false }) {
  const dimensions = imageDimensions[image];
  return <a className="service-photo-link" href={`/assets/${image}`} target="_blank" rel="noreferrer" aria-label={`Abrir foto completa: ${alt}`}><Image src={`/assets/${image}`} alt={alt} width={dimensions.width} height={dimensions.height} priority={priority} sizes="(max-width: 760px) 90vw, 40vw" style={{ maxWidth: dimensions.width }} /></a>;
}

const siteUrl = "https://tuttostudioautomotivo.com.br";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return {};
  return {
    title: `${service.menuLabel} em Icaraí, Niterói | Tutto Studio Automotivo`,
    description: `${service.description} Conheça o processo, benefícios e agende seu atendimento na Tutto Studio Automotivo, em Icaraí, Niterói.`,
    alternates: { canonical: `/servicos/${service.slug}` },
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  // Serviços atendidos para carro e moto usam as mesmas fotos do catálogo,
  // apresentadas juntas também no encerramento da página.
  const galleryImages = service.motorcycleImage
    ? [
      { image: service.image, label: "CARRO", alt: `${service.menuLabel} realizado em um carro` },
      { image: service.motorcycleImage, label: "MOTO", alt: `${service.menuLabel} realizado em uma motocicleta` },
    ]
    : (service.gallery ?? [service.image]).map((image, index) => ({
      image,
      label: service.comparisonLabels?.[index] ?? null,
      alt: `Imagem do serviço ${service.menuLabel}`,
    }));

  const primaryDimensions = imageDimensions[service.image];
  const heroSide = !service.heroGallery && !service.heroCover && (primaryDimensions.width / primaryDimensions.height < 1.35 || service.slug === "insulfilm");

  const pageUrl = `${siteUrl}/servicos/${service.slug}`;
  const serviceSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: service.menuLabel,
        description: service.description,
        url: pageUrl,
        image: `${siteUrl}/assets/${service.image}`,
        areaServed: { "@type": "City", name: "Niterói" },
        provider: { "@id": `${siteUrl}/#localbusiness` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Serviços", item: `${siteUrl}/#servicos` },
          { "@type": "ListItem", position: 3, name: service.menuLabel, item: pageUrl },
        ],
      },
    ],
  };

  return <main className="service-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c") }} />
    <header className="service-page-nav"><Link href="/" aria-label="Voltar ao início" className="service-page-brand"><Image src="/assets/tutto-logo-transparent.png" alt="Tutto Studio Automotivo" width={190} height={64} /></Link><Link href="/#servicos" className="service-page-back">← TODOS OS SERVIÇOS</Link></header>
    <section className={`service-page-hero${service.heroGallery ? " service-page-hero-with-pair" : service.heroCover ? " service-page-hero-cover" : heroSide ? " service-page-hero-with-side" : ""}${service.slug === "restauracao-de-farois" ? " service-page-hero-headlights" : ""}`}>
      <div className={`service-page-hero-media${service.heroGallery ? " service-page-hero-pair" : ""}`} style={service.heroGallery ? { gridTemplateColumns: service.heroGallery.map((image) => `${imageDimensions[image].width / imageDimensions[image].height}fr`).join(" "), aspectRatio: service.heroGallery.reduce((sum, image) => sum + imageDimensions[image].width / imageDimensions[image].height, 0) } : undefined}>{(service.heroGallery ?? [service.image]).map((image, index) => <figure key={image}><ServicePhoto image={image} alt={`${service.title}${service.comparisonLabels ? " — " + service.comparisonLabels[index] : ""}`} priority />{service.comparisonLabels && <figcaption>{service.comparisonLabels[index]}</figcaption>}</figure>)}</div>
      <div className="service-page-shade" aria-hidden="true" />
      <div className="service-page-hero-content"><p>ESTÉTICA AUTOMOTIVA EM ICARAÍ, NITERÓI</p><h1>{service.title}</h1><p className="service-page-lead">{service.description}</p><div><strong>{service.startingPrice}</strong><a href={whatsapp} target="_blank" rel="noreferrer">AGENDAR PELO WHATSAPP ↗</a></div></div>
    </section>
    <section className="service-page-content">
      <div className="service-page-intro"><span>{service.number}</span><div><p>CONHEÇA O SERVIÇO</p><h2>CUIDADO DEFINIDO<br />PARA <em>O SEU VEÍCULO.</em></h2></div></div>
      <div className="service-page-grid">
        <article><h2>O que é</h2><p>{service.whatIs}</p></article>
        <article><h2>Para quem é</h2><p>{service.forWho}</p></article>
        <article><h2>Benefícios</h2><ul>{service.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}</ul></article>
        <article><h2>Duração</h2><p>{service.duration}</p></article>
        <article className="service-process"><h2>Processo</h2><ol>{service.process.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, "0")}</span>{step}</li>)}</ol></article>
        <article><h2>Cuidados</h2><p>{service.care}</p></article>
      </div>
    </section>
    <section className="service-page-gallery"><div><p>FOTOS REAIS DO STUDIO</p><h2>RESULTADOS E<br /><em>ACABAMENTOS.</em></h2><p>Confira registros reais do atendimento e do cuidado aplicado em cada etapa do serviço.</p></div><div className="service-page-gallery-media">{galleryImages.map(({ image, label, alt }) => <figure key={image}><ServicePhoto image={image} alt={alt} />{label && <figcaption>{label}</figcaption>}</figure>)}</div></section>
    <section className="service-page-faq"><div><p>DÚVIDAS FREQUENTES</p><h2>ANTES DE<br /><em>AGENDAR.</em></h2></div><div>{serviceFaqs.map(({ question, answer }) => <details key={question}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}</div></section>
    <section className="service-page-cta"><p>PRONTO PARA CUIDAR DO SEU VEÍCULO?</p><h2>AGENDE SEU<br /><em>ATENDIMENTO.</em></h2><a href={whatsapp} target="_blank" rel="noreferrer">FALAR COM A TUTTO NO WHATSAPP ↗</a></section>
    <footer className="service-page-footer"><Link href="/">TUTTO STUDIO AUTOMOTIVO</Link><span>ICARAÍ · NITERÓI</span></footer>
  </main>;
}




import Image from "next/image";
import Link from "next/link";
import { whatsapp } from "../data/services";

export const metadata = {
  title: "Sobre a Tutto Studio Automotivo | Icaraí, Niterói",
  description: "Conheça a filosofia, o processo, a estrutura e o padrão de cuidado da Tutto Studio Automotivo, em Icaraí, Niterói.",
  alternates: { canonical: "/sobre" },
};

const anchors = [
  ["Nossa Filosofia", "filosofia"],
  ["Nosso Processo", "processo"],
  ["Nossa Estrutura", "estrutura"],
  ["Nossa Equipe", "equipe"],
  ["Produtos e Tecnologias", "tecnologia"],
  ["Como Cuidamos do Seu Veículo", "cuidado"],
];

export default function SobrePage() {
  return <main className="about-page">
    <header className="service-page-nav"><Link href="/" aria-label="Voltar ao início" className="service-page-brand"><Image src="/assets/tutto-logo-transparent.png" alt="Tutto Studio Automotivo" width={190} height={64} /></Link><Link href="/" className="service-page-back">← VOLTAR AO INÍCIO</Link></header>
    <section className="about-page-hero">
      <Image src="/assets/tutto-fachada-nova.png" alt="Fachada da Tutto Studio Automotivo em Icaraí" fill priority sizes="100vw" />
      <div className="about-page-hero-shade" />
      <div className="about-page-hero-content"><p>SOBRE A TUTTO</p><h1>O CUIDADO<br />COMEÇA <em>ANTES<br />DO SERVIÇO.</em></h1><span>RUA MINISTRO OTÁVIO KELLY, 568 · ICARAÍ · NITERÓI/RJ</span></div>
    </section>
    <nav className="about-page-anchors" aria-label="Navegação da página Sobre a Tutto"><div>{anchors.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}<a href="#agendar">Agende seu atendimento</a></div></nav>

    <section id="filosofia" className="about-page-section about-philosophy">
      <div className="about-page-wrap about-page-two-col"><div><p className="about-page-kicker">NOSSA FILOSOFIA</p><h2>CADA VEÍCULO<br />MERECE <em>ATENÇÃO<br />AOS DETALHES.</em></h2></div><div className="about-page-copy"><p>Na TUTTO Studio Automotivo, acreditamos que cuidar de um veículo vai muito além de deixá-lo limpo.</p><p>Cada carro possui características, necessidades e condições diferentes. Por isso, nosso trabalho começa antes da execução: observamos, avaliamos e entendemos o que o veículo realmente precisa.</p><p>Nossa filosofia é baseada em três princípios:</p><ul><li><strong>Precisão</strong> para escolher o procedimento adequado.</li><li><strong>Cuidado</strong> para respeitar cada superfície e cada detalhe.</li><li><strong>Transparência</strong> para orientar o cliente de forma clara sobre o que realmente vale a pena realizar.</li></ul><p>Não buscamos simplesmente entregar um carro com aparência impecável. Buscamos proporcionar uma experiência de cuidado que preserve, proteja e valorize o veículo.</p><blockquote>“Não cuidamos apenas da aparência. Cuidamos do patrimônio que você escolheu.”</blockquote></div></div>
    </section>

    <section id="processo" className="about-page-section about-process">
      <div className="about-page-wrap"><div className="about-page-section-heading"><p className="about-page-kicker">NOSSO PROCESSO</p><h2>CADA ETAPA TEM<br /><em>UM PROPÓSITO.</em></h2><p>Na TUTTO, cada serviço segue um processo organizado para que o veículo receba o tratamento adequado às suas características e condições.</p></div><div className="about-process-line">{[
        ["Avaliação", "Antes de iniciar o serviço, observamos o estado geral do veículo e identificamos necessidades específicas de limpeza, correção, proteção ou acabamento."],
        ["Preparação", "Preparamos o veículo e as superfícies que serão trabalhadas, utilizando procedimentos adequados para reduzir riscos e preservar materiais."],
        ["Execução", "Realizamos o serviço seguindo uma sequência técnica definida para cada procedimento, respeitando o tempo e os cuidados necessários."],
        ["Detalhamento", "Após a etapa principal, revisamos áreas e detalhes que fazem diferença no resultado final."],
        ["Inspeção", "O veículo passa por uma conferência final para verificar acabamento, limpeza e qualidade da execução."],
        ["Entrega", "O carro é entregue ao cliente após a finalização do processo, com orientação sobre cuidados e manutenção quando necessário."],
      ].map(([title, copy], index) => <article key={title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{copy}</p></article>)}</div><p className="about-process-signoff">Na TUTTO, o resultado final não é apenas uma etapa do serviço. É parte do processo.</p></div>
    </section>

    <section id="estrutura" className="about-page-section about-structure">
      <div className="about-page-wrap about-page-two-col"><div><p className="about-page-kicker">NOSSA ESTRUTURA</p><h2>UM AMBIENTE<br />PREPARADO PARA<br /><em>CUIDAR DO SEU<br />VEÍCULO.</em></h2><address><strong>TUTTO Studio Automotivo</strong><br />Rua Ministro Otávio Kelly, 568<br />Icaraí — Niterói/RJ</address></div><div className="about-page-copy"><p>Um ambiente preparado para cuidar do seu veículo.</p><p>A TUTTO Studio Automotivo foi planejada para oferecer um ambiente organizado, funcional e preparado para diferentes etapas da estética automotiva.</p><p>Nossa estrutura combina áreas de lavagem, detalhamento e acabamento em um espaço pensado para proporcionar maior controle durante a execução dos serviços.</p><p>Cada área possui uma função dentro da operação, permitindo que o veículo seja movimentado e trabalhado de forma organizada.</p><p>O ambiente também foi projetado para proporcionar uma experiência diferenciada ao cliente, unindo funcionalidade, organização e a identidade visual premium da TUTTO.</p><p>Estamos em Icaraí, Niterói, em uma localização de fácil acesso para nossos clientes.</p></div></div><div className="about-structure-gallery"><Image src="/assets/tutto-fachada-nova.png" alt="Entrada da Tutto Studio Automotivo" width={900} height={650} /><Image src="/assets/brilho-profundo.jpeg" alt="Área de atendimento e acabamento da Tutto" width={900} height={650} /><Image src="/assets/qualidade-na-entrega.png" alt="Veículo em atendimento na Tutto" width={900} height={650} /></div>
    </section>

    <section id="equipe" className="about-page-section about-team"><div className="about-page-wrap about-page-two-col"><div><p className="about-page-kicker">NOSSA EQUIPE</p><h2>PESSOAS FAZEM<br />PARTE DE <em>CADA<br />DETALHE.</em></h2></div><div className="about-page-copy"><p>Pessoas fazem parte de cada detalhe da experiência TUTTO.</p><p>Por trás de cada veículo atendido pela TUTTO existe uma equipe comprometida com a qualidade da execução e com o cuidado em cada etapa do serviço.</p><p>Nosso trabalho exige atenção, responsabilidade e respeito pelo veículo do cliente.</p><p>Mais do que executar procedimentos, buscamos entender as características de cada automóvel e seguir os cuidados necessários para preservar suas superfícies e alcançar o resultado esperado.</p><p>Na TUTTO, acreditamos que um bom resultado começa com pessoas que entendem a importância de cada detalhe.</p><p><strong>Cuidado, atenção e responsabilidade fazem parte do nosso padrão de atendimento.</strong></p></div></div><div className="about-team-pending"><span>FOTO DA EQUIPE</span><p>Espaço reservado para a foto e os nomes da equipe.</p></div></section>

    <section id="tecnologia" className="about-page-section about-technology"><div className="about-page-wrap about-page-two-col"><div><p className="about-page-kicker">PRODUTOS E TECNOLOGIAS</p><h2>TECNOLOGIA<br />APLICADA PARA<br /><em>PRESERVAR,<br />PROTEGER E<br />VALORIZAR.</em></h2></div><div className="about-page-copy"><p>Na estética automotiva, o resultado depende da combinação entre conhecimento, técnica, produtos adequados e execução cuidadosa.</p><p>Por isso, na TUTTO utilizamos produtos e tecnologias selecionados de acordo com o tipo de serviço, a superfície trabalhada e a condição do veículo.</p><p>Nosso objetivo não é utilizar o maior número de produtos, mas utilizar o produto adequado, da maneira adequada, para cada situação.</p><p>Trabalhamos com processos voltados para pintura, vidros, plásticos, borrachas, couro, tecidos e componentes internos.</p><p>A tecnologia está presente nos produtos e equipamentos. A qualidade do resultado está na forma como eles são utilizados.</p></div></div><div className="about-tech-brands" aria-label="Marcas utilizadas pela Tutto">
      {[
        { name: "Vonixx", slug: "vonixx", url: "https://www.vonixx.com.br/", logo: "https://vonixx.com.br/wp-content/uploads/2024/10/logo-vonixx-branco-.webp" },
        { name: "Nasiol ZR53", slug: "nasiol", url: "https://www.nasiol.com/", logo: "https://www.google.com/s2/favicons?domain=nasiol.com&sz=128", icon: true },
        { name: "Kers", slug: "kers", url: "https://www.kers.com.br/", logo: "https://static.wixstatic.com/media/838dcf_cfe2bee344744b70a98529e39913e92e~mv2.png/v1/fill/w_98,h_40,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/LOGO-KERS.png" },
        { name: "Easytech", slug: "easytech", url: "https://www.easytechshield.com.br/", logo: "https://lojabarak.com.br/cdn/shop/collections/easytech-logo.png?v=1670337675" },
        { name: "Protelim", slug: "protelim", url: "https://protelim.com.br/", logo: "/assets/protelim-logo.png" },
        { name: "Alcance Pro", slug: "alcance-pro", url: "https://alcancepro.com.br/", logo: "/assets/alcance-pro-logo.png" },
        { name: "Cadillac", slug: "cadillac", url: "https://www.cadillaccarcare.com.br/", logo: "/assets/cadillac-logo.png" },
        { name: "CarPro", slug: "carpro", url: "https://carpro.global/", logo: "/assets/carpro-logo.png" },
        { name: "Ultra IR Pro", slug: "ultra-ir-pro", url: "https://ultrairpro.com.br/", logo: "/assets/ultra-ir-pro-logo.png" },
        { name: "SGT by Sigma", slug: "sgt-by-sigma", url: "https://www.sigmaferramentas.com.br/", logo: "/assets/sgt-by-sigma-logo.png" },
      ].map(({ name, slug, url, logo, icon }) => <a className={`about-tech-brand about-tech-brand-${slug}${icon ? " about-tech-brand-icon" : ""}`} href={url} target="_blank" rel="noreferrer" key={name} aria-label={`Conheça a marca ${name}`}><img src={logo} alt={name} loading="lazy" /><span>{name}</span></a>)}
    </div></section>

    <section id="cuidado" className="about-page-section about-care"><div className="about-page-wrap about-page-two-col"><div><p className="about-page-kicker">COMO CUIDAMOS DO VEÍCULO</p><h2>PORQUE <em>CADA<br />DETALHE<br />IMPORTA.</em></h2></div><div className="about-page-copy"><p>Quando um veículo entra na TUTTO, ele passa a ser tratado com atenção em cada etapa do processo.</p><p>Começamos pela avaliação das condições do veículo e pela identificação das necessidades específicas do serviço contratado.</p><p>Durante a execução, utilizamos procedimentos adequados para cada superfície, evitando tratamentos desnecessários e respeitando as características dos materiais.</p><p>A atenção está na pintura, vidros, rodas, pneus, plásticos, couro, tecidos, frestas e áreas de difícil acesso.</p><p>Após a execução, realizamos uma inspeção final para conferir o resultado antes da entrega. Também orientamos o cliente sobre os cuidados necessários para conservar o resultado alcançado e prolongar os benefícios do tratamento realizado.</p><blockquote>Porque, para nós, um serviço bem executado não termina quando o carro fica pronto. Ele termina quando o cliente percebe a diferença.</blockquote></div></div></section>

    <section id="agendar" className="about-page-cta"><p>SEU VEÍCULO MERECE UM CUIDADO À ALTURA</p><h2>AGENDE SEU<br /><em>ATENDIMENTO.</em></h2><a href={whatsapp} target="_blank" rel="noreferrer">AGENDAR PELO WHATSAPP ↗</a></section>
    <footer className="service-page-footer"><Link href="/">TUTTO STUDIO AUTOMOTIVO</Link><span>RUA MINISTRO OTÁVIO KELLY, 568 · ICARAÍ · NITERÓI/RJ</span></footer>
  </main>;
}

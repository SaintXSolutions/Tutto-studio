"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import LetterDrop from "./LetterDrop";

const MAPS_URL = "https://maps.app.goo.gl/jrEi1SxbWZD7DHAf6";
const TOTAL_GOOGLE_REVIEWS = 43;
const CAROUSEL_ROWS = 2;

// Avaliações públicas exibidas na ficha do Google Maps em 11/09/2026.
// Mantemos uma seleção real no carrossel e encaminhamos a pessoa para a ficha
// completa, onde o Google mostra todas as avaliações e seus dados atualizados.
const reviewSeeds = [
  ["Momo 2Rio", "M2", "Local Guide", 25, "Sinceramente, fiquei feliz com o trabalho da Tutto Studio Automotivo 🔥 Deixei meu carro para uma limpeza completa e o resultado ficou impecável. Interior como novo, acabamento super caprichado, cheiro agradável… parece carro que acabou de sair da concessionária 👌 Equipe profissional, atenciosa e muito detalhista, faz toda a diferença. Recomendo 100% para quem quer dar uma nova vida ao carro 🚗✨ Muito obrigado, com certeza voltarei!", "5 meses atrás", ["/assets/review-momo-01.png", "/assets/review-momo-02.png"]],
  ["Roberta Pavan", "RP", "Cliente", 6, "Gostei muito do atendimento do Iago. Muito atencioso e o serviço foi muito bem executado. O carro ficou um espetáculo!", "3 meses atrás"],
  ["Anne Malvao", "AM", "Cliente", 4, "Gostei muitíssimo da lavagem que fizeram no meu carro. O atendimento foi gentil, rápido e realizado com muito capricho.", "3 meses atrás"],
  ["Luceli Nolasco", "LN", "Local Guide", 46, "Excelente serviço, com muita competência, dedicação, qualidade, eficiência e atendimento muito simpático. Fiquei encantada com o resultado!", "5 meses atrás", ["/assets/review-luceli-01.png"]],
  ["Bruno Farias", "BF", "Cliente", 3, "Atendimento e serviços maravilhosos. Tudo perfeito. O carro ficou nota 10. Parabéns pelo serviço.", "3 meses atrás"],
  ["rafael lessa", "RL", "Local Guide", 5, "Levei meu carro ao estúdio e fiquei extremamente satisfeito com o resultado. O atendimento foi excelente desde o primeiro contato, com atenção aos detalhes e transparência.", "4 meses atrás"],
  ["Guilherme Pires", "GP", "Local Guide", 5, "Experiência fora da curva! A lavagem detalhada superou minhas expectativas, com muito cuidado, atenção aos detalhes e resultado impecável.", "3 meses atrás"],
  ["Indiara Velho", "IV", "Cliente", 2, "Fiquei extremamente satisfeita e recomendo para quem busca qualidade e confiança. O cuidado nos detalhes, o capricho e o profissionalismo fizeram toda a diferença.", "4 meses atrás"],
  ["Marceli Sam", "MS", "Local Guide", 54, "Serviço de altíssimo nível! Levei meu carro para uma limpeza na Tutto Studio Automotivo e o carro ficou um show. Atendimento impecável, equipe muito caprichosa e detalhista. Recomendo demais para quem busca confiança e um acabamento diferenciado. Nota 10!", "5 meses atrás"],
  ["Gustavo Correa", "GC", "Cliente", 3, "Fiz uma lavagem completa no meu carro e fiquei extremamente satisfeito com o resultado. O serviço foi impecável, com muita atenção aos detalhes e um cuidado que realmente faz diferença.", "3 meses atrás"],
  ["Doris d'Alincourt", "DA", "Local Guide", 218, "Fui atendida com extrema atenção e o resultado foi excelente! Meu carro saiu como novo. A vitrificação ficou espetacular. Valeu a pena. Obrigada Tutto, vocês me ganharam.", "5 meses atrás"],
  ["Amanda Maciel", "AM", "Cliente", 1, "Fiz a vitrifição full com a Tutto. Recomendo fortemente. Equipe profissional e atendimento personalizado. Não tem erro!", "2 meses atrás"],
  ["Lucas Torres", "LT", "Cliente", 3, "Ótimo serviço e atendimento! Funcionários simpáticos e prestativos. Com certeza voltarei mais vezes.", "5 meses atrás"],
  ["Guilherme R Lobo", "GL", "Cliente", 1, "Fiz uma lavagem completa no carro. Ficou impecável. Parece outro carro. Fiquei muito satisfeito.", "3 meses atrás"],
  ["Marcelo Souza", "MS", "Local Guide", 9, "Ambiente muito bacana, moderno e excelente atendimento. Carro ficou zero. Voltarei com certeza.", "5 meses atrás"],
  ["Village Salesianos", "VS", "Cliente", 2, "Atendimento excelente e lavagem diferenciada. Destaque para atenção e cuidado do Iago.", "4 meses atrás"],
  ["Alvaro Pintos", "AP", "Local Guide", 28, "Fiquei muito satisfeito com os serviços prestados nos meus veículos.", "4 meses atrás"],
  ["Raphael Luiz Seda Ferreira", "RF", "Cliente", 7, "Iago foi super atencioso e respeitoso. Serviço com muito esmero. Detalhista e cuidadoso.", "2 meses atrás"],
  ["Raul Sousa", "RS", "Cliente", 8, "Lugar de qualidade! Pessoas educadas e a limpeza impecável, cada detalhe, cada cantinho! Super recomendo!", "4 meses atrás"],
  ["Bruno Rovetta", "BR", "Cliente", 11, "Atendimento, qualidade e prazo! Só levo meus carros na Tutto Studio.", "4 meses atrás"],
  ["Tunay Martini", "TM", "Local Guide", 30, "Atendimento ótimo! Profissionais solícitos, perfeccionistas e educados! Tutto está de parabéns!", "5 meses atrás"],
  ["Jacqueline Sardinha Campos da Silva", "JS", "Cliente", 4, "Excelente, desde o primeiro contato! Lavagem impecável, virei cliente. Obrigada Tutto!", "5 meses atrás"],
  ["Bergson Cajueiro", "BC", "Cliente", 5, "Ótima experiência, tanto para carro como para moto; atenção, cuidado e pontualidade.", "5 meses atrás"],
  ["Nilton Santos", "NS", "Cliente", 8, "Show de bola!!! Qualidade e ótimo atendimento!!!! Os meninos são atenciosos e detalhistas!!!!", "Editado 5 meses atrás"],
  ["Ana Beatriz Muniz", "AB", "Cliente", 2, "Atendimento e serviços impecáveis!!! Super recomendo.", "5 meses atrás"],
  ["Cristiane do Carmo Gonçalves", "CG", "Cliente", 9, "Trabalho de alta qualidade, limpeza minuciosa. Excelente.", "5 meses atrás"],
  ["Reynaldo Viana", "RV", "Cliente", 3, "Empresa altamente qualificada em lavagens e detalhamento automotivo na região de Icaraí.", "5 meses atrás"],
  ["caio polizzo", "CP", "Cliente", 2, "Atendimento e serviço de qualidade!", "5 meses atrás"],
  ["Carla Psicóloga", "CP", "Cliente", 4, "Excelente serviço.", "2 meses atrás"],
  ["Diego Cardoso", "DC", "Cliente", 1, "Qualidade absurda.", "5 meses atrás"],
  ["Marianne Martins", "MM", "Cliente", 4, "Gostaria de registrar minha satisfação com o atendimento e o serviço prestado. Fui muito bem atendida desde o primeiro contato, com profissionais atenciosos, transparentes e que demonstram conhecimento técnico.", "Editado um dia atrás"],
  ["Pedro Oliveira", "PO", "Local Guide", 19, "Gostei do atendimento e das explicações sobre o serviço.", "um dia atrás"],
  ["Vanessa tiezzi", "VT", "Cliente", 2, "Serviço de muita qualidade, atendimento maravilhoso! O carro ficou novo! Recomendo.", "uma semana atrás"],
  ["Ana Riet", "AR", "Cliente", 8, "Simplesmente perfeitos! Adriana e equipe fazem um trabalho excepcional de detailing automotivo, com foco em perfeição. Meu carro ficou novo. Recomendo muitíssimo!", "2 semanas atrás"],
  ["Sidney Dettino Jr", "SD", "Local Guide", 424, "Serviço de altíssimo padrão. A Adriana e sua equipe oferecem um atendimento diferenciado e um cuidado minucioso em cada etapa da lavagem detalhada. A entrega é espetacular.", "3 semanas atrás"],
  ["Isabela Pamela da Silva Costa", "IC", "Cliente", 3, "Sem palavras para a equipe: Iago, Jonatas e Adriana! Trabalho maravilhoso! Perfeição nos detalhes, carinho com o nosso veículo e no atendimento!", "um mês atrás"],
  ["Ramon Martins", "RM", "Cliente", 0, "", "2 meses atrás"],
  ["Bruno Bragança", "BB", "Cliente", 1, "", "4 meses atrás"],
  ["Leonardo Cordeiro", "LC", "Cliente", 5, "", "4 meses atrás"],
  ["Luis Felipe SS", "LF", "Local Guide", 13, "", "4 meses atrás"],
  ["Felipe Huguenin", "FH", "Cliente", 2, "", "5 meses atrás"],
  ["daniela dani", "DD", "Cliente", 1, "", "5 meses atrás"],
  ["Jonatas Brahiimy", "JB", "Cliente", 1, "", "5 meses atrás"],
];

// Fotos de perfil públicas visíveis na ficha da Tutto no Google Maps.
// O sufixo de tamanho é ampliado para manter nitidez nos cards do site.
const profilePhotos = {
  "Momo 2Rio": "https://lh3.googleusercontent.com/a-/ALV-UjVIMJ-CFgjrnaEYQqPEG7egmeuEXHINr3eaaXXK8dBmb7sqTr_L=w36-h36-p-rp-mo-ba12-br100",
  "Roberta Pavan": "https://lh3.googleusercontent.com/a/ACg8ocIzXgl0CCB-ZCMG8-f81qFFxPNUFmEmLKtcu07abeGI5ssHtw=w36-h36-p-rp-mo-br100",
  "Anne Malvao": "https://lh3.googleusercontent.com/a-/ALV-UjXi8fdnEhHpvDVCt82MK_xqjFvu7BeH1D5X_I14bdHGkFiDIhgc=w36-h36-p-rp-mo-br100",
  "Luceli Nolasco": "https://lh3.googleusercontent.com/a-/ALV-UjU126jMdQLX5bBcF1Q0qAcEYRTZyAmecGryEGdjG9CspOdub5nZ=w36-h36-p-rp-mo-ba12-br100",
  "Bruno Farias": "https://lh3.googleusercontent.com/a-/ALV-UjW33wSLh-S37oAOw8I1D5HpdHounou2_--tOCm8FZBZXCUyjcrFiQ=w36-h36-p-rp-mo-br100",
  "rafael lessa": "https://lh3.googleusercontent.com/a-/ALV-UjXrBqeh5GoXkKZpbzF9Cs580HHqvz1_NPE_APuHziAwgl_JHCsmPw=w36-h36-p-rp-mo-ba12-br100",
  "Guilherme Pires": "https://lh3.googleusercontent.com/a/ACg8ocJzERxqQETp_pIltLfNkbt4VLqvqs6BG7tZZfsl2_lLEQkBHQ=w36-h36-p-rp-mo-ba12-br100",
  "Indiara Velho": "https://lh3.googleusercontent.com/a-/ALV-UjVUR-cA3g4sIolX6BLAfwZ4GmlnRjlFEE0IcFBqzgFISSJvyKA=w36-h36-p-rp-mo-br100",
  "Marceli Sam": "https://lh3.googleusercontent.com/a-/ALV-UjXkNL0SAHaemItn_KBgB2C7SNNE28ThZmc92UlNFhYgWF3Y5SZfag=w36-h36-p-rp-mo-ba12-br100",
  "Gustavo Correa": "https://lh3.googleusercontent.com/a/ACg8ocInAnDHDxcuCZLCstGznXqxKb7qihDARt0U05lgzVZSUekCEg=w36-h36-p-rp-mo-br100",
  "Doris d'Alincourt": "https://lh3.googleusercontent.com/a-/ALV-UjWdQLfgS6BmMASqPqII-XX5wJtpB_8QJLfosCS8Ca1DbIZgjls3VQ=w36-h36-p-rp-mo-ba12-br100",
  "Amanda Maciel": "https://lh3.googleusercontent.com/a/ACg8ocICdoHRdqkGvwaAdDfb8APHdSXzAT9CuHKlaGvGX55TNyVEeg=w36-h36-p-rp-mo-br100",
  "Lucas Torres": "https://lh3.googleusercontent.com/a/ACg8ocJCwB5041OzUVIwcv8CIMtLf5Pe_H3Kpbgriu7OG1l4e-IGfg=w36-h36-p-rp-mo-br100",
  "Guilherme R Lobo": "https://lh3.googleusercontent.com/a-/ALV-UjWEDC6MWo1sVTYG7NSYi7b-uWkAXbhGq9smqJ_Iz-9U-nakSLVyWQ=w36-h36-p-rp-mo-br100",
  "Marcelo Souza": "https://lh3.googleusercontent.com/a/ACg8ocJ4zpFnsWL31-QsTQrdX66Lxh2RZsBYbMLbtQkkigjIE-sYwg=w36-h36-p-rp-mo-ba12-br100",
  "Village Salesianos": "https://lh3.googleusercontent.com/a/ACg8ocJdV7AQG_9xzSYNyxEfkeJ_grgCZe2J3lWLZCV4EZoLWREWRA=w36-h36-p-rp-mo-br100",
  "Alvaro Pintos": "https://lh3.googleusercontent.com/a-/ALV-UjXRNdX8FFT0v6GVGa8c3-jcFQOYYLJAqBnD0pWJYjIvyH2IPYE=w36-h36-p-rp-mo-ba12-br100",
  "Raphael Luiz Seda Ferreira": "https://lh3.googleusercontent.com/a-/ALV-UjWWHMh-Kr-l-UiZ5heQm3pu5l4yPqhHbG5mwX3uUaK3FnIZ_yZ3=w36-h36-p-rp-mo-br100",
  "Raul Sousa": "https://lh3.googleusercontent.com/a-/ALV-UjUwq7ZiOPh_QtficAHFjwhPQpARvLwlDiFyPzb6Wwiyfl8hRfIX=w36-h36-p-rp-mo-br100",
  "Bruno Rovetta": "https://lh3.googleusercontent.com/a-/ALV-UjWSrNtsXCIHoxGS_dGqu2RrLgBj95Nfae4ITNrBHnQnRTZiAoRo=w36-h36-p-rp-mo-br100",
  "Tunay Martini": "https://lh3.googleusercontent.com/a-/ALV-UjVxOAqqO4_AFj1bxqrV7tBT7LpowLYqjMQnoBVWPmWRCII9LKTAhA=w36-h36-p-rp-mo-ba12-br100",
  "Jacqueline Sardinha Campos da Silva": "https://lh3.googleusercontent.com/a/ACg8ocLAWZjhiOiSvq6rc61hOKre3E9oyxRmLtnl_kE5m3uoSj9LMw=w36-h36-p-rp-mo-br100",
  "Bergson Cajueiro": "https://lh3.googleusercontent.com/a-/ALV-UjXq8ZsKh4MMlNxNXsb8hCXroyaZHerKL7fWxuM8KDMdb3TcS7BL1Q=w36-h36-p-rp-mo-br100",
  "Nilton Santos": "https://lh3.googleusercontent.com/a-/ALV-UjUj-uS-0_ZTuUa1o_WzZFodtsGJdITmha4NiZJf8kxVmXB3fvIlVQ=w36-h36-p-rp-mo-br100",
  "Ana Beatriz Muniz": "https://lh3.googleusercontent.com/a/ACg8ocKx5pidpqvEgTPKWEwYFb2rQ6lhyt2ftV3Eho-3kt38Y5aeYQ=w36-h36-p-rp-mo-br100",
  "Cristiane do Carmo Gonçalves": "https://lh3.googleusercontent.com/a-/ALV-UjX1D-APSdZstxgV59VGRW6QPe2hzpPCrEeKXfCEHY2tSDIk7-hE=w36-h36-p-rp-mo-br100",
  "Reynaldo Viana": "https://lh3.googleusercontent.com/a-/ALV-UjVl-BWAgEQIvy3uz-TdwOF2HbmXg2Lv7uRfHYCvpTxwKxntxfj8_w=w36-h36-p-rp-mo-br100",
  "caio polizzo": "https://lh3.googleusercontent.com/a/ACg8ocLyJS7Rq3AYqOmoScT_puhpYJOKOm8TKBnkDVpojG2Np4G3iw=w36-h36-p-rp-mo-br100",
  "Carla Psicóloga": "https://lh3.googleusercontent.com/a/ACg8ocJQTM6DCTOhcYwtms9u2NgJxO0aFI6Y1pQsvE1EI2clMSHHFw=w36-h36-p-rp-mo-br100",
  "Diego Cardoso": "https://lh3.googleusercontent.com/a/ACg8ocLdgJq4DxOzLsnYcl2NEBDAxETdFvJgP05SmKyqDrEgCU9OzQ=w36-h36-p-rp-mo-br100",
  "Marianne Martins": "https://lh3.googleusercontent.com/a-/ALV-UjVi19-YsQRfwxEVqINvbbBo_GHRmpU7z7p4FSBv5LDIru3KtoYW=w36-h36-p-rp-mo-br100",
  "Pedro Oliveira": "https://lh3.googleusercontent.com/a/ACg8ocK4WsOUOJDzxgmeZxa11AA_KzSgwWzqiErZj5rIzLDD7TgKOg=w36-h36-p-rp-mo-ba12-br100",
  "Vanessa tiezzi": "https://lh3.googleusercontent.com/a/ACg8ocLETJm1K0ssYdmylLa8FL3vvvdxcwn-4lGqkExF8sFQzNs4zQ=w36-h36-p-rp-mo-br100",
  "Ana Riet": "https://lh3.googleusercontent.com/a-/ALV-UjXlQ3S6j8NTEloCVj6FlVNwyXYZBq0OovGuFUq-WNq5XXZ57KTv=w36-h36-p-rp-mo-br100",
  "Sidney Dettino Jr": "https://lh3.googleusercontent.com/a-/ALV-UjUPVUS_mcve1PfN6AQDx_MLWLPyKpbepLSj63ScqcPlufeFMj84=w36-h36-p-rp-mo-ba12-br100",
  "Isabela Pamela da Silva Costa": "https://lh3.googleusercontent.com/a/ACg8ocKcBNm5j1nkCt3ctAlTXMvdTQNW76zijeg835kumoaJTLl_cwg=w36-h36-p-rp-mo-br100",
};

const profileAvatar = (url) => url.replace(/w36-h36/, "w96-h96");

const avatar = (initials, hue) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="hsl(${hue} 76% 54%)"/><stop offset="1" stop-color="#101114"/></linearGradient></defs><rect width="96" height="96" rx="48" fill="url(#g)"/><text x="48" y="56" fill="white" font-family="Arial, sans-serif" font-size="30" font-weight="700" text-anchor="middle">${initials}</text></svg>`)}`;

// Avaliações sem comentário ficam contabilizadas no total do Google, mas não
// entram no carrossel para que nenhum card vazio apareça no site.
export const reviews = reviewSeeds.map(([name, initials, type, reviewCount, text, date, photos = []], index) => {
  return {
    id: index + 1,
    name,
    avatar: profilePhotos[name] ? profileAvatar(profilePhotos[name]) : avatar(initials, (index * 31 + 348) % 360),
    fallbackAvatar: avatar(initials, (index * 31 + 348) % 360),
    type,
    reviewCount,
    rating: 5,
    text,
    date,
    photos,
  };
}).filter((review) => review.text.trim().length > 0);

// Fotos de perfil do Google podem expirar ou ser recusadas fora do Maps. O
// fallback local evita que o navegador exponha o ícone de imagem quebrada e
// preserva uma identificação elegante para cada cliente.
function ReviewAvatar({ review, className = "" }) {
  const applyFallback = (event) => {
    const image = event.currentTarget;
    if (image.dataset.fallbackApplied) return;
    image.dataset.fallbackApplied = "true";
    image.src = review.fallbackAvatar;
  };

  return <img src={review.avatar} alt="" referrerPolicy="no-referrer" onError={applyFallback} className={className} />;
}

const ease = [0.22, 1, 0.36, 1];

function GoogleMark({ className = "h-6 w-6" }) {
  return <svg className={className} viewBox="0 0 48 48" aria-label="Google" role="img">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.72 1.22 9.22 3.61l6.86-6.86C35.9 2.36 30.32 0 24 0 14.61 0 6.51 5.39 2.56 13.22l7.99 6.2C12.4 13.52 17.72 9.5 24 9.5Z" />
    <path fill="#4285F4" d="M46.1 24.5c0-1.58-.14-3.1-.4-4.57H24v8.64h12.4c-.54 2.8-2.11 5.17-4.5 6.77l7.29 5.65C43.55 36.96 46.1 31.25 46.1 24.5Z" />
    <path fill="#34A853" d="M24 48c6.48 0 11.92-2.14 15.9-5.81l-7.29-5.65c-2.03 1.36-4.62 2.16-8.61 2.16-6.27 0-11.59-4.02-13.45-9.6l-8.05 6.2C6.42 43.02 14.53 48 24 48Z" />
    <path fill="#FBBC05" d="M10.55 28.99A14.42 14.42 0 0 1 9.8 24c0-1.73.3-3.4.75-4.99l-8-6.2A24 24 0 0 0 0 24c0 4.02.96 7.82 2.55 11.19l8-6.2Z" />
  </svg>;
}

export function SectionHeader({ variant = "dark" }) {
  const white = variant === "white";
  if (variant === "light") {
    return <motion.header className="mx-auto grid max-w-[78rem] gap-8 border-b border-black/15 pb-9 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-12" variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}>
      <motion.div variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.6, ease }} className="border-b border-black/10 pb-7 md:border-b-0 md:border-r md:pb-0 md:pr-8">
        <p className="mb-5 flex items-center gap-3 text-[0.58rem] font-extrabold tracking-[0.2em] text-black/60 before:h-px before:w-6 before:bg-[#e51b23]">AVALIAÇÕES NO GOOGLE</p>
        <strong className="block font-sans text-[clamp(4.8rem,8.7vw,8rem)] font-black leading-[.74] tracking-[-.1em] text-[#08090b]">5,0</strong>
        <span className="mt-5 block text-[0.72rem] tracking-[.14em] text-[#ff2029]">★★★★★</span>
        <span className="mt-2 block text-[0.55rem] font-extrabold tracking-[.14em] text-black/60">{TOTAL_GOOGLE_REVIEWS} AVALIAÇÕES</span>
      </motion.div>
      <motion.div variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.7, ease }}>
        <h2 className="m-0 max-w-[10ch] font-sans text-[clamp(3.4rem,7vw,7.4rem)] font-black leading-[.78] tracking-[-.09em] text-[#08090b]"><span className="block whitespace-nowrap"><LetterDrop>QUEM</LetterDrop></span><span className="block whitespace-nowrap"><LetterDrop>CONHECE</LetterDrop></span><span className="block whitespace-nowrap"><LetterDrop>A TUTTO,</LetterDrop></span><span className="block whitespace-nowrap text-[#ff2029]"><LetterDrop>RECOMENDA.</LetterDrop></span></h2>
      </motion.div>
    </motion.header>;
  }
  return <motion.header className="mx-auto max-w-[78rem] text-left" variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.11 } } }}>
    <motion.p variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.6, ease }} className={`mb-5 flex items-center gap-4 text-[0.78rem] font-extrabold tracking-[0.25em] before:h-px before:w-10 before:bg-[#e51b23] ${white ? "text-black/60" : "text-white/70"}`}>O QUE NOSSOS CLIENTES DIZEM</motion.p>
    <div className="grid items-end gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,25rem)] lg:gap-12">
      <motion.h2 variants={{ hidden: { opacity: 0, y: 25 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.7, ease }} className={`m-0 inline-flex flex-col items-start text-left font-sans font-extrabold leading-[.95] tracking-[-.06em] normal-case ${white ? "text-[#08090b]" : "text-white"}`}><span className={`block whitespace-nowrap ${white ? "text-[#08090b]" : "text-white"}`}><LetterDrop>Avaliações reais</LetterDrop></span><span className="block whitespace-nowrap text-[#ff2029]"><LetterDrop>No Google Maps</LetterDrop></span></motion.h2>
      <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.65, ease }} className={`reviews-intro-copy pb-1 ${white ? "text-black/65" : "text-white/65"}`}>A confiança de quem já viveu a experiência Tutto.</motion.div>
    </div>
  </motion.header>;
}

export function ReviewCard({ review, featured, variant = "dark" }) {
  const light = variant === "light";
  const white = variant === "white";
  const cardTheme = light
    ? `relative overflow-hidden rounded-[0.55rem] bg-[linear-gradient(145deg,#ff2a34_0%,#df101b_54%,#a9000a_100%)] ${featured ? "border-[#870009] shadow-[0_20px_40px_rgba(229,27,35,.35)]" : "border-[#b7000b] shadow-[0_12px_28px_rgba(159,0,9,.22)]"}`
    : white
      ? `rounded-[0.72rem] border-[#e51b23]/80 bg-white shadow-[0_12px_28px_rgba(8,9,11,.08)] ${featured ? "border-[#e51b23] shadow-[0_10px_28px_rgba(229,27,35,.15)]" : ""}`
      : `rounded-[0.72rem] bg-[#0b0c0f]/95 shadow-[inset_0_1px_rgba(255,255,255,.04)] ${featured ? "border-[#e51b23]/80 shadow-[0_0_28px_rgba(229,27,35,.12)]" : "border-[#e51b23]/55"}`;
  return <motion.article layout initial={{ opacity: 0, y: 30, scale: 0.98 }} animate={{ opacity: 1, y: featured && light ? -8 : 0, scale: 1 }} exit={{ opacity: 0, x: -30, scale: 0.98 }} transition={{ duration: 0.48, ease }} whileHover={{ y: featured && light ? -13 : -5 }} className={`min-h-72 border p-5 text-left transition-[border-color,box-shadow,transform] duration-300 sm:p-6 hover:border-[#ff2029] hover:shadow-[0_16px_34px_rgba(229,27,35,.2)] ${cardTheme}`}>
    {light && <><span aria-hidden="true" className={`absolute inset-x-0 top-0 h-1 ${featured ? "bg-white" : "bg-gradient-to-r from-white via-white/55 to-transparent"}`} /><span aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-white/10 blur-2xl" /></>}
    <div className="relative flex items-center gap-3"><ReviewAvatar review={review} className={`h-11 w-11 shrink-0 rounded-full object-cover ${light ? "ring-1 ring-white/50" : white ? "ring-1 ring-black/10" : ""}`} /><div className="min-w-0"><strong className={`block truncate text-[0.78rem] font-bold ${light ? "text-white" : white ? "text-[#08090b]" : "text-white"}`}>{review.name}</strong><span className={`block text-[0.65rem] ${light ? "text-white/75" : white ? "text-black/55" : "text-white/55"}`}>{review.type} · {review.reviewCount} avaliações</span></div><GoogleMark className="ml-auto h-6 w-6 shrink-0" /></div>
    <div className="mt-4 text-[0.98rem] tracking-[.1em] text-[#f9c919]" aria-label={`${review.rating} estrelas`}>{"★".repeat(review.rating)}</div>
    {review.text && <p className={`relative mt-4 text-[0.82rem] leading-[1.55] ${light ? "text-white/90" : white ? "text-black/75" : "text-white/78"}`}>“{review.text}”</p>}
    {review.photos.length > 0 && <div className={`mt-5 grid gap-2 ${review.photos.length > 1 ? "grid-cols-2" : "grid-cols-1"}`} aria-label={`Fotos enviadas por ${review.name} na avaliação`}>
      {review.photos.map((photo, index) => <a key={photo} href={photo} target="_blank" rel="noreferrer" className={`group relative block overflow-hidden rounded-md border bg-black ${white ? "border-black/15" : "border-white/10"}`} aria-label={`Abrir foto ${index + 1} enviada por ${review.name}`}><img src={photo} alt={`Foto ${index + 1} enviada por ${review.name} na avaliação do Google`} className="h-56 w-full object-contain transition duration-500 group-hover:scale-[1.02] sm:h-64" /><span className="absolute bottom-2 left-2 rounded bg-black/70 px-2 py-1 text-[0.58rem] font-bold tracking-[.12em] text-white opacity-0 transition group-hover:opacity-100">VER FOTO ↗</span></a>)}
    </div>}
    <time className={`relative mt-5 block text-[0.66rem] ${light ? "text-white/70" : white ? "text-black/45" : "text-white/45"}`}>{review.date}</time>
  </motion.article>;
}

export function CarouselControls({ startIndex, endIndex, onPrevious, onNext, isPaused, variant = "dark" }) {
  const light = variant === "light";
  const white = variant === "white";
  const bright = light || white;
  const arrowTheme = bright ? "border-[#a80009] bg-[#e51b23] text-white shadow-[0_8px_18px_rgba(229,27,35,.28)]" : "border-[#e51b23]/80 bg-black/50 text-white/80 shadow-[0_0_14px_rgba(229,27,35,.16)]";
  const progressTheme = bright ? "border-black/15 bg-white text-black/60" : "border-white/15 bg-black/30 text-white/65";
  const dividerTheme = bright ? "border-black/15 text-black/80" : "border-white/15 text-white/85";
  return <><button type="button" onClick={onPrevious} className={`absolute left-0 top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border text-xl transition hover:-translate-x-1 hover:border-[#ff2029] hover:text-[#ff2029] hover:shadow-[0_0_20px_rgba(229,27,35,.3)] ${arrowTheme}`} aria-label="Avaliações anteriores">←</button><button type="button" onClick={onNext} className={`absolute right-0 top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border text-xl transition hover:translate-x-1 hover:border-[#ff2029] hover:text-[#ff2029] hover:shadow-[0_0_20px_rgba(229,27,35,.3)] ${arrowTheme}`} aria-label="Próximas avaliações">→</button><div className={`mt-7 flex flex-wrap items-center justify-center gap-x-0 gap-y-2 rounded-full border px-3 py-1.5 text-[0.64rem] sm:mx-auto sm:w-fit sm:flex-nowrap ${progressTheme}`}><span className="flex items-center gap-2 pr-3"><span className={`grid h-5 w-5 place-items-center rounded-full border border-[#ff2029] text-[0.42rem] text-[#e51b23] shadow-[0_0_10px_rgba(229,27,35,.2)] ${isPaused ? "" : "animate-pulse"}`}>▶</span>{isPaused ? "Carrossel pausado" : "Carrossel em reprodução automática"}</span><AnimatePresence mode="wait"><motion.b key={startIndex} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} className={`border-x px-3 font-extrabold ${dividerTheme}`}>{String(startIndex + 1).padStart(2, "0")}–{String(endIndex).padStart(2, "0")} / {String(reviews.length).padStart(2, "0")}</motion.b></AnimatePresence><span className="flex items-center gap-1.5 pl-3"><span className="flex -space-x-1.5">{reviews.slice(0, 4).map((review) => <ReviewAvatar key={review.id} review={review} className={`h-4 w-4 rounded-full border object-cover ${bright ? "border-white" : "border-[#0b0c0f]"}`} />)}</span>{TOTAL_GOOGLE_REVIEWS} avaliações reais</span></div></>;
}

export function ReviewsCarousel({ variant = "dark" }) {
  const reducedMotion = useReducedMotion();
  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false);
  const [columns, setColumns] = useState(3);
  const restartTimer = useRef(null);
  const touchStart = useRef(null);
  const pageSize = columns * CAROUSEL_ROWS;
  const totalPages = Math.ceil(reviews.length / pageSize);
  const activePage = page % totalPages;
  const startIndex = activePage * pageSize;
  const endIndex = Math.min(startIndex + pageSize, reviews.length);
  // Cada página é um grupo fechado de duas faixas: entram e saem juntas.
  const visibleReviews = useMemo(() => reviews.slice(startIndex, endIndex), [startIndex, endIndex]);

  // Mantém sempre duas faixas, adaptando a quantidade de colunas a cada breakpoint.
  useEffect(() => {
    const updateColumns = () => setColumns(window.innerWidth >= 1280 ? 3 : window.innerWidth >= 768 ? 2 : 1);
    updateColumns();
    window.addEventListener("resize", updateColumns);
    return () => window.removeEventListener("resize", updateColumns);
  }, []);

  useEffect(() => setPage((current) => current % totalPages), [totalPages]);
  const move = (direction) => {
    setPage((current) => (current + direction + totalPages) % totalPages);
    setPaused(true);
    window.clearTimeout(restartTimer.current);
    restartTimer.current = window.setTimeout(() => setPaused(false), 4000);
  };

  useEffect(() => {
    if (paused || reducedMotion) return undefined;
    const autoplay = window.setInterval(() => setPage((current) => (current + 1) % totalPages), 5000);
    return () => window.clearInterval(autoplay);
  }, [paused, reducedMotion, totalPages]);

  useEffect(() => () => window.clearTimeout(restartTimer.current), []);

  return <motion.div variants={{ hidden: { opacity: 0, y: 30, scale: 0.98 }, visible: { opacity: 1, y: 0, scale: 1 } }} transition={{ duration: 0.7, ease }} className="mt-10" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onTouchStart={(event) => { touchStart.current = event.touches[0].clientX; }} onTouchEnd={(event) => { const distance = event.changedTouches[0].clientX - touchStart.current; if (Math.abs(distance) > 48) move(distance > 0 ? -1 : 1); }}>
    <div className="relative mx-auto max-w-[78rem] px-9"><AnimatePresence mode="wait"><motion.div key={`${activePage}-${columns}`} className={`grid gap-4 ${columns === 1 ? "mx-auto max-w-md grid-cols-1" : columns === 2 ? "mx-auto max-w-4xl grid-cols-2" : "grid-cols-3"}`}>{visibleReviews.map((review, slot) => <ReviewCard key={review.id} review={review} featured={slot === Math.floor(columns / 2)} variant={variant} />)}</motion.div></AnimatePresence><CarouselControls startIndex={startIndex} endIndex={endIndex} onPrevious={() => move(-1)} onNext={() => move(1)} isPaused={paused} variant={variant} /></div>
  </motion.div>;
}

export function ReviewsCTA({ variant = "dark" }) {
  const light = variant === "light";
  const white = variant === "white";
  return <motion.div variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.6, ease }} className="mt-7 text-center"><motion.a whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} href={MAPS_URL} target="_blank" rel="noreferrer" className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-[#f0202a] bg-[linear-gradient(90deg,rgba(229,27,35,.95),rgba(168,0,10,.9)_58%,rgba(20,5,7,.94))] px-7 text-[0.78rem] font-bold text-white shadow-[0_10px_26px_rgba(229,27,35,.25)] transition hover:border-[#ff5960] hover:shadow-[0_12px_34px_rgba(229,27,35,.4)] sm:px-9"><svg viewBox="0 0 24 24" className="h-5 w-5 text-white" aria-hidden="true"><path d="M12 21s7-6.1 7-12A7 7 0 1 0 5 9c0 5.9 7 12 7 12Z" fill="none" stroke="currentColor" strokeWidth="1.9" /><circle cx="12" cy="9" r="2.25" fill="currentColor" /></svg>Ver todas as avaliações no Google Maps <motion.span className="text-xl text-white" whileHover={{ x: 4 }}>→</motion.span></motion.a><p className={`mt-9 text-[0.62rem] font-extrabold tracking-[.22em] ${(light || white) ? "text-black/45" : "text-white/45"}`}>TUTTO — MAIS DO QUE CUIDADO, PADRÃO.</p></motion.div>;
}

function ReviewHighlights() {
  const highlightNames = ["Roberta Pavan", "Anne Malvao", "Momo 2Rio"];
  const highlights = highlightNames.map((name) => reviews.find((review) => review.name === name)).filter(Boolean);
  return <motion.div variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.7, ease }} className="mx-auto mt-10 grid max-w-[78rem] md:grid-cols-[14rem_minmax(0,1fr)] md:gap-12">
    <div className="hidden md:block" />
    <div className="border-t border-black/15">
      {highlights.map((review) => <article key={review.id} className="grid gap-4 border-b border-black/15 py-6 sm:grid-cols-[minmax(0,1fr)_9rem] sm:items-center sm:gap-8">
        <p className="m-0 max-w-[33rem] text-[0.82rem] leading-[1.55] text-black/80">“{review.text}”</p>
        <div className="text-left sm:text-right"><strong className="block text-[0.56rem] font-extrabold tracking-[.1em] text-black">{review.name.toUpperCase()}</strong><span className="mt-1 block text-[0.48rem] tracking-[.08em] text-black/45">Avaliação no Google</span></div>
      </article>)}
      <a href={MAPS_URL} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-[0.62rem] font-extrabold tracking-[.12em] text-[#e51b23] transition hover:text-black">VER TODAS AS AVALIAÇÕES NO GOOGLE MAPS <span aria-hidden="true">↗</span></a>
    </div>
  </motion.div>;
}

export default function GoogleReviewsSection({ variant = "dark" }) {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.16 });
  const reducedMotion = useReducedMotion();
  const light = variant === "light";
  const white = variant === "white";
  return <section id="avaliacoes" ref={sectionRef} className={`relative overflow-hidden px-4 py-28 sm:px-6 sm:py-36 ${(light || white) ? "bg-white text-[#08090b]" : "bg-[#08090b]"}`}>{light && <span id="resultados" className="absolute -top-24" aria-hidden="true" />}{!light && !white && <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[-18rem] h-[34rem] w-[54rem] -translate-x-1/2 bg-[radial-gradient(ellipse,rgba(229,27,35,.16),transparent_68%)] blur-2xl" />}<motion.div initial="hidden" animate={inView || reducedMotion ? "visible" : "hidden"} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }} className="relative mx-auto max-w-[88rem]"><SectionHeader variant={variant} />{light ? <ReviewHighlights /> : <><ReviewsCarousel variant={variant} /><ReviewsCTA variant={variant} /></>}</motion.div></section>;
}

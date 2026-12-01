import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://tuttostudioautomotivo.com.br"),
  title: "Tutto Studio Automotivo | Estética Automotiva em Icaraí, Niterói",
  description: "Estética automotiva premium em Icaraí, Niterói: lavagem detalhada, polimento técnico, vitrificação, higienização interna, insulfilm e tratamentos automotivos.",
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/assets/tutto-mark-transparent.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: ["/icon.svg"],
    apple: [{ url: "/assets/tutto-mark-transparent.png", type: "image/png", sizes: "180x180" }],
  },
};

export default function RootLayout({ children }) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}

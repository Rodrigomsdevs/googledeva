import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, DM_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'eVigia — Monitoramento e Proteção de Computadores para Empresas',
  description:
    'Monitore a produtividade, bloqueie pendrive, sites e programas e receba alertas na hora com o Radar de Palavras. A partir de R$ 19,90 por máquina. Teste grátis por 7 dias.',
  openGraph: {
    title: 'eVigia — Monitoramento e Proteção de Computadores para Empresas',
    description:
      'Monitore a produtividade, bloqueie pendrive, sites e programas e receba alertas na hora. A partir de R$ 19,90 por máquina. Teste grátis por 7 dias.',
    type: 'website',
    locale: 'pt_BR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'eVigia — Monitoramento e Proteção de Computadores para Empresas',
    description:
      'Veja tudo, bloqueie pendrive, sites e programas e aja na hora com o Radar de Palavras.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${plusJakarta.variable} ${dmSans.variable} ${jetbrainsMono.variable} dark`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#000000] text-[#FAFAFA] antialiased"
      >
        {children}
      </body>
    </html>
  );
}

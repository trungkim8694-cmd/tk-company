import type { Metadata } from "next";
import { Noto_Sans_JP, Noto_Serif_JP } from "next/font/google";
import { getDictionary } from "@/lib/dictionaries";
import { DictionaryProvider } from "@/components/DictionaryProvider";
import LanguagePrompt from "@/components/LanguagePrompt";
import "../globals.css";

export const dynamic = 'force-static';

const notoSansJP = Noto_Sans_JP({
  variable: "--font-sans",
  subsets: ["latin"],
});

const notoSerifJP = Noto_Serif_JP({
  weight: ["400", "700"],
  variable: "--font-serif",
  subsets: ["latin"],
});

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const dict = await getDictionary(resolvedParams.lang);
  
  return {
    title: dict.meta.meta_title,
    description: dict.meta.meta_desc,
  };
}

export async function generateStaticParams() {
  return [{ lang: 'ja' }, { lang: 'en' }, { lang: 'vi' }, { lang: 'zh' }];
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const resolvedParams = await params;
  const dict = await getDictionary(resolvedParams.lang);

  return (
    <html
      lang={resolvedParams.lang}
      className={`${notoSansJP.variable} ${notoSerifJP.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <DictionaryProvider dictionary={dict}>
          {children}
          <LanguagePrompt />
        </DictionaryProvider>
      </body>
    </html>
  );
}

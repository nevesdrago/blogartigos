import type { Metadata } from "next";
import Header from "./components/Header";
import Footer from "./components/Footer";



export const metadata: Metadata = {
  title: "BlogArtigos",
  description: "Os melhores artigos.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR">
      <body>
        <Header></Header>
        {children}
        <Footer></Footer>
        </body>
    </html>
  );
}

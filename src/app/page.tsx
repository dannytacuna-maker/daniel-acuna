import { About } from "@/components/About";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Skills } from "@/components/Skills";

export default function Home() {
  return (
    <>
      <div className="site-rails" aria-hidden="true">
        <span className="site-rail-cross" />
      </div>
      <Header />
      <main id="content">
        <Hero />
        <Skills />
        <About />
      </main>
      <Footer />
    </>
  );
}

import {Container} from "@/components/container";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";

export default function Home() {
  return (
    <div className="layout">
      <div className="layout-lines-container">
        <div className="left-line"></div>
        <div className="right-line"></div>
      </div>
      <Container>
        <Navbar />
        <Hero />
      </Container>
      <div className="hero-image-container">
        <div className="horizontal-line"></div>
        <img className="hero-image" src="/hero-ui-v5.webp" alt="Photo" />
      </div>
    </div>
  );
}

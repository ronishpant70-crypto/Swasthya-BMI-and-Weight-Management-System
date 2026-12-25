import Hero from "../components/landing/Hero";
import Features from "../components/landing/Features";
import HowItWorks from "../components/landing/HowItWorks";
import CallToAction from "../components/landing/CallToAction";
import MovementGallery from "../components/landing/MovementGallery";

export default function Home() {
  return (
    <>
      <Hero />
      <MovementGallery />
      <Features />
      <HowItWorks />
      <CallToAction />
    </>
  );
}

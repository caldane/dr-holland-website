import Hero from "@/components/Hero/Hero";
import InfoBar from "@/components/InfoBar/InfoBar";
import Welcome from "@/components/Welcome/Welcome";
import ServicesPreview from "@/components/ServicesPreview/ServicesPreview";
import CtaBanner from "@/components/CtaBanner/CtaBanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <InfoBar />
      <Welcome />
      <ServicesPreview />
      <CtaBanner />
    </>
  );
}

import Navbar from "@/components/common/Navbar";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Hero from "./hero/Hero";
import FirstStep from "./first-step/FirstStep";
import SecondStep from "./second-step/SecondStep";
import WhySelfCare from "./why-self-care/WhySelfCare";
import Community from "./community/Community";
import BookNow from "./book-now/BookNow";
import Footer from "./footer/Footer";

export default function HomePage() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <FirstStep />
        <SecondStep />
        <WhySelfCare />
        <Community />
        <BookNow />
        <Footer />
      </main>
    </>
  );
}

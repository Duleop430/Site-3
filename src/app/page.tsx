import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Gallery from "@/components/Gallery";
import Menu from "@/components/Menu";
import ReservationForm from "@/components/ReservationForm";
import PracticalInfo from "@/components/PracticalInfo";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Gallery />
      <Menu />
      <ReservationForm />
      <PracticalInfo />
    </>
  );
}

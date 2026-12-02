import AboutUs from "@/component/AboutUs";
import HeroBanner from "@/component/Banner";
import ContactBookingSection from "@/component/Contact";
import Doctor from "@/component/Doctor";
import FaqSection from "@/component/Faq";
import FooterSection from "@/component/Footer";
import GallerySection from "@/component/Gallery";
import Services from "@/component/Services";
import Image from "next/image";

export default function Home() {
  return (
   <div>
    <HeroBanner/>
    <AboutUs/>
    <Services/>
    <Doctor/>
    <GallerySection/>
    <FaqSection/>
    <ContactBookingSection/>
    <FooterSection/>
    
   </div>
  );
}

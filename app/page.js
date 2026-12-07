import TestimonialSection from "../component/Testimonial"
import AboutUs from "../component/AboutUs";
import HeroBanner from "../component/Banner";
import ContactBookingSection from "../component/Contact";
import DoctorsSection from "../component/Doctor";
import FaqSection from "../component/Faq";
import FooterSection from "../component/Footer";
import GallerySection from "../component/Gallery";
import Services from "../component/Services";

export default function Home() {
  return (
    <div>
      <HeroBanner />
      <AboutUs />
      <Services />
      <DoctorsSection />
      <GallerySection />
      <TestimonialSection />
      <ContactBookingSection />
      <FaqSection />

      <FooterSection />
    </div>
  );
}

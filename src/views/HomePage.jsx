/* =============================================================================
   HomePage.jsx
   Page-level composition for the home page. It receives all the data as
   props and hands each piece to the component that needs it.
   ============================================================================= */

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Release from "@/components/Release";
import Shows from "@/components/Shows";
import About from "@/components/About";
import Footer from "@/components/Footer";

export default function HomePage({ band = {}, release = null, shows = [], socials = [] }) {
  return (
    <>
      <Navbar page="home" bandName={band.name} />

      {/* Sections appear in this order, top to bottom */}
      <main>
        <Hero bandName={band.name} tagline={band.tagline} release={release} />
        <Release release={release} />
        <Shows shows={shows} />
        <About bio={band.bio} />
      </main>

      <Footer page="home" bandName={band.name} email={band.email} socials={socials} />
    </>
  );
}

import SequenceSection from "@/components/SequenceSection";
import AboutDrink from "@/components/AboutDrink";
import FeedbackForm from "@/components/FeedbackForm";
import ComingSoon from "@/components/ComingSoon";
import HamburgerMenu from "@/components/HamburgerMenu";
import Ingredients from "@/components/Ingredients";
import ProductShowcase from "@/components/ProductShowcase";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#121212]">
      <HamburgerMenu />

      {/* Sequence 2: HERO. Text adjusted to not blur the can. */}
      <section id="home">
        <SequenceSection sequencePath="/sequence2" frameCount={75}>
          <div className="text-right w-full px-10 md:px-32 pointer-events-none">
            {/* Removed backdrop-blur and reduced opacity to avoid obscuring the product details */}
            <h2 className="text-6xl md:text-9xl font-bold text-white/90 drop-shadow-2xl">
              RE<br />DEFINE<br />ENERGY.
            </h2>
          </div>
        </SequenceSection>
      </section>

      {/* Main Content Flow */}
      <div id="about">
        <AboutDrink />
      </div>

      <Ingredients />

      {/* Product Section: Redirects to /checkout */}
      <ProductShowcase />

      {/* Sequence 1: "Small Place" Feature 
          We remove the nested overflow-auto. 
          The 'h-[200vh]' gives the window enough track to scroll "past" it while it sticks.
          The sticky container is constrained to a small box size.
      */}
      <section className="py-20 bg-[#121212] flex justify-center">
        <div className="w-full max-w-lg md:max-w-2xl">
          <SequenceSection
            sequencePath="/sequence1"
            // Reset startFrame as sequence only has 30 frames total
            startFrame={0}
            frameCount={30}
            className="h-[200vh] relative" // The track length
            stickyClassName="sticky top-32 h-[500px] w-full rounded-3xl overflow-hidden border border-white/10" // The small visual box
          >
            <div className="text-center mt-32">
              <h3 className="text-5xl font-black text-white mix-blend-difference tracking-widest">ORIGIN</h3>
            </div>
          </SequenceSection>
        </div>
      </section>

      <div id="contact">
        <FeedbackForm />
      </div>

      <ComingSoon />
    </main>
  );
}

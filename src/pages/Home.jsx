import { Link } from 'react-router-dom';
import SectionDivider from '../components/SectionDivider';

// Mock images (replace with actual imports if needed, currently using the ones in public or assets)
import heroBg from '../assets/hero_dancer.png';
import natarajaWatermark from '../assets/nataraja_motif.png';
import templeArchitecture from '../assets/temple_pillars.png';

const Home = () => {
  return (
    <div className="bg-palm min-h-screen">
      
      {/* 1. Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden temple-gradient">
        {/* Multi-transparent red overlay */}
        <div className="absolute inset-0 bg-maroon/40 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        
        {/* Subtle Nataraja Watermark */}
        <div 
          className="absolute inset-0 bg-no-repeat bg-center opacity-15"
          style={{ backgroundImage: `url(${natarajaWatermark})`, backgroundSize: '40%' }}
        ></div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center mt-12">
          <h1 className="text-5xl md:text-7xl lg:text-8xl text-gold mb-6 tracking-wider text-shadow-md">
            Srutilaya
          </h1>
          <p className="font-sans text-lg md:text-xl text-palm mb-10 tracking-widest uppercase font-light">
            Preserving Tradition Through Bharatanatyam
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <Link to="/contact" className="px-8 py-3 bg-vermilion text-palm font-sans uppercase tracking-wider text-sm hover:bg-gold hover:text-maroon transition-all duration-500 border border-transparent">
              Join Now
            </Link>
            <Link to="/about" className="px-8 py-3 bg-transparent text-gold font-sans uppercase tracking-wider text-sm border border-gold hover:bg-gold/10 transition-all duration-500">
              Explore
            </Link>
          </div>
        </div>
      </section>

      {/* 2. About Srutilaya */}
      <section className="py-20 px-4 max-w-6xl mx-auto bg-kolam relative">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 relative p-4">
            <div className="temple-border">
              <img 
                src={templeArchitecture} 
                alt="Temple Architecture" 
                className="w-full h-[500px] object-cover grayscale-[20%] sepia-[30%]"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-4 -left-4 w-24 h-24 border-b-2 border-l-2 border-vermilion opacity-50"></div>
            <div className="absolute -top-4 -right-4 w-24 h-24 border-t-2 border-r-2 border-vermilion opacity-50"></div>
          </div>
          <div className="order-1 md:order-2 text-center md:text-left space-y-6">
            <h2 className="text-4xl text-maroon mb-2">The Gurukul Parampara</h2>
            <div className="w-16 h-1 bg-gold mx-auto md:mx-0 mb-8"></div>
            <p className="font-sans text-dark leading-loose text-lg">
              Srutilaya is more than an academy; it is a sacred space dedicated to the preservation and propagation of Bharatanatyam in its purest form. Rooted in the ancient Gurukul system, we emphasize discipline, devotion, and a deep understanding of our cultural heritage.
            </p>
            <p className="font-sans text-dark leading-loose text-lg">
              Here, dance is not taught merely as an art form, but as a spiritual discipline—a path to experiencing the divine through movement, rhythm, and expression.
            </p>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* 3. Dance Philosophy */}
      <section className="py-20 px-4 max-w-7xl mx-auto text-center">
        <h2 className="text-4xl text-maroon mb-4">Our Philosophy</h2>
        <p className="font-sans text-dark max-w-2xl mx-auto mb-16 uppercase tracking-widest text-sm">
          The Three Pillars of Bharatanatyam
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Abhinaya */}
          <div className="p-8 border border-gold/30 hover:border-vermilion transition-colors duration-500 bg-white/50">
            <h3 className="text-2xl text-vermilion mb-4">Abhinaya</h3>
            <p className="font-sans text-dark leading-relaxed">
              The art of expression. We teach our students to internalize emotions and narrate ancient epics through subtle facial expressions and intricate hand gestures (mudras), transforming the dancer into a storyteller.
            </p>
          </div>
          
          {/* Nritta */}
          <div className="p-8 border border-gold/30 hover:border-vermilion transition-colors duration-500 bg-white/50 relative -top-0 md:-top-8">
            <h3 className="text-2xl text-vermilion mb-4">Nritta</h3>
            <p className="font-sans text-dark leading-relaxed">
              Pure, abstract dance. Focusing on exactness of rhythm, geometry of the body, and crisp footwork. Nritta celebrates the joy of movement, aligning the dancer's energy with universal cosmic rhythms.
            </p>
          </div>

          {/* Bhakti */}
          <div className="p-8 border border-gold/30 hover:border-vermilion transition-colors duration-500 bg-white/50">
            <h3 className="text-2xl text-vermilion mb-4">Bhakti</h3>
            <p className="font-sans text-dark leading-relaxed">
              Complete devotion. At Srutilaya, every performance is an offering to the divine. We nurture a profound sense of humility and reverence, ensuring the art remains a spiritual pursuit rather than a mere performance.
            </p>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* 4. Student Achievements */}
      <section className="py-20 px-4 bg-maroon/5 bg-kolam relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-maroon mb-4">Path of Dedication</h2>
            <div className="w-16 h-1 bg-vermilion mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-palm p-8 temple-border text-center">
              <h4 className="font-serif text-3xl text-gold mb-2">108+</h4>
              <p className="font-sans text-maroon font-semibold uppercase tracking-wider text-sm mb-4">Arangetrams</p>
              <p className="font-sans text-dark text-sm">Successful debut performances marking the completion of foundational training.</p>
            </div>
            <div className="bg-palm p-8 temple-border text-center">
              <h4 className="font-serif text-3xl text-gold mb-2">25+</h4>
              <p className="font-sans text-maroon font-semibold uppercase tracking-wider text-sm mb-4">Years of Heritage</p>
              <p className="font-sans text-dark text-sm">Preserving and passing down the authentic Thanjavur bani (style) continuously.</p>
            </div>
            <div className="bg-palm p-8 temple-border text-center">
              <h4 className="font-serif text-3xl text-gold mb-2">500+</h4>
              <p className="font-sans text-maroon font-semibold uppercase tracking-wider text-sm mb-4">Stage Performances</p>
              <p className="font-sans text-dark text-sm">Participation in prestigious sabhas, temple festivals, and cultural events nationwide.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Gallery Preview */}
      <section className="py-20 px-4 max-w-7xl mx-auto text-center">
        <h2 className="text-4xl text-maroon mb-12">Glimpses of Tradition</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-12">
          {/* Placeholder grid elements */}
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className="relative aspect-square overflow-hidden group bg-dark/20">
              <img 
                src={heroBg} 
                alt="Gallery preview" 
                className="object-cover w-full h-full grayscale-[40%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-in-out"
              />
              <div className="absolute inset-0 bg-maroon/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          ))}
        </div>

        <Link to="/gallery" className="inline-block px-10 py-3 bg-transparent text-maroon border-2 border-maroon font-sans uppercase tracking-widest text-sm hover:bg-maroon hover:text-palm transition-colors duration-500">
          View Full Gallery
        </Link>
      </section>

      <SectionDivider />

      {/* 7. Footer is rendered in App.jsx globally */}
      
    </div>
  );
};

export default Home;

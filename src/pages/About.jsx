import SectionDivider from '../components/SectionDivider';
import templeArchitecture from '../assets/temple_pillars.png';

const About = () => {
  return (
    <div className="bg-palm min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto text-center mb-16">
        <h1 className="text-5xl text-maroon mb-6">Our Heritage</h1>
        <div className="w-24 h-1 bg-gold mx-auto mb-8"></div>
        <p className="font-sans text-dark text-lg leading-relaxed">
          Srutilaya was founded with a singular vision: to preserve the authenticity of the Thanjavur bani of Bharatanatyam and impart it to the next generation in the true spirit of the Gurukul parampara.
        </p>
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <div className="temple-border p-2 bg-white">
            <img 
              src={templeArchitecture} 
              alt="Tradition" 
              className="w-full h-[400px] object-cover grayscale-[30%] sepia-[20%]"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl text-vermilion mb-4">The Guru-Shishya Tradition</h2>
            <p className="font-sans text-dark leading-loose">
              We believe that dance cannot be learned through syllabus alone; it requires transmission from Guru to Shishya. At Srutilaya, training involves not just physical rigor, but the cultivation of humility, patience, and devotion.
            </p>
            <p className="font-sans text-dark leading-loose">
              Our students spend years mastering the adavus (basic steps) before progressing to complex items. This builds a strong foundation that lasts a lifetime.
            </p>
          </div>
        </div>

        <SectionDivider />

        <div className="text-center mt-20">
          <h2 className="text-3xl text-maroon mb-8">Core Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="bg-white/50 p-8 border border-gold/20">
              <h3 className="text-xl text-gold mb-3 font-semibold">Parampara</h3>
              <p className="font-sans text-sm text-dark">Upholding the unbroken lineage of classical traditions.</p>
            </div>
            <div className="bg-white/50 p-8 border border-gold/20">
              <h3 className="text-xl text-gold mb-3 font-semibold">Shraddha</h3>
              <p className="font-sans text-sm text-dark">Approaching the art form with absolute faith and reverence.</p>
            </div>
            <div className="bg-white/50 p-8 border border-gold/20">
              <h3 className="text-xl text-gold mb-3 font-semibold">Sadhana</h3>
              <p className="font-sans text-sm text-dark">Dedicated, rigorous, and mindful daily practice.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;

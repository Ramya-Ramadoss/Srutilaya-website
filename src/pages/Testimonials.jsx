import SectionDivider from '../components/SectionDivider';

const Testimonials = () => {
  const testimonials = [
    {
      quote: "Srutilaya doesn't just teach steps; they instill a sense of devotion and discipline that my daughter carries into every aspect of her life. The Gurukul atmosphere is truly authentic.",
      author: "Radha Iyer",
      relation: "Parent of Senior Student"
    },
    {
      quote: "My Arangetram journey under the Guru's guidance was transformative. The emphasis on Bhava and traditional Margam has deeply rooted me in our culture.",
      author: "Ananya Krishnan",
      relation: "Alumni"
    },
    {
      quote: "Finding an institution that refuses to compromise on the purity of the Thanjavur bani is rare today. Srutilaya is a temple of art.",
      author: "Dr. R. Venkatraman",
      relation: "Classical Arts Critic"
    }
  ];

  return (
    <div className="bg-palm min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto text-center mb-16">
        <h1 className="text-5xl text-maroon mb-6">Voices of Our Community</h1>
        <div className="w-24 h-1 bg-gold mx-auto mb-8"></div>
        <p className="font-sans text-dark text-lg leading-relaxed">
          Experiences of our students, parents, and well-wishers who are part of the Srutilaya family.
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        {testimonials.map((testimonial, index) => (
          <div key={index} className="bg-white/50 p-12 border border-gold/30 temple-border relative flex flex-col justify-between">
            <div className="text-6xl text-gold opacity-20 font-serif absolute top-4 left-6">"</div>
            <p className="font-sans text-dark leading-relaxed text-lg italic relative z-10 mb-10 pt-4">
              "{testimonial.quote}"
            </p>
            <div className="mt-auto border-t border-gold/20 pt-6">
              <h4 className="font-serif text-xl text-maroon mb-1">{testimonial.author}</h4>
              <p className="font-sans text-sm text-vermilion uppercase tracking-widest">{testimonial.relation}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-20">
        <SectionDivider />
      </div>
    </div>
  );
};

export default Testimonials;

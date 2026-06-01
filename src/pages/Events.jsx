import { useState } from 'react';
import SectionDivider from '../components/SectionDivider';

const Events = () => {
  const [activeTab, setActiveTab] = useState('upcoming');

  const upcomingEvents = [
    {
      title: "Annual Vijayadasami Admissions",
      date: "October 12, 2026",
      location: "Srutilaya Main Campus, Chennai",
      description: "The traditional day of beginning classical arts. We welcome new students to begin their journey with special poojas.",
      type: "Admission"
    },
    {
      title: "Margazhi Mahotsavam Performance",
      date: "December 20, 2026",
      location: "Narada Gana Sabha, Chennai",
      description: "Senior students of Srutilaya will present a thematic Margam dedicated to Lord Shiva.",
      type: "Performance"
    },
    {
      title: "Arangetram: Kumari Meera",
      date: "February 15, 2027",
      location: "Bharatiya Vidya Bhavan",
      description: "Solo debut performance by our student Meera after 7 years of rigorous Gurukul training.",
      type: "Arangetram"
    }
  ];

  const pastEvents = [
    {
      title: "Silver Jubilee Celebrations",
      date: "August 2025",
      location: "Music Academy, Chennai",
      description: "A grand celebration of 25 years of Srutilaya, featuring performances by our esteemed alumni.",
      type: "Legacy Event"
    },
    {
      title: "Natyanjali Festival",
      date: "March 2024",
      location: "Chidambaram Nataraja Temple",
      description: "A traditional offering to Lord Shiva by the senior troupe of our academy during Mahashivaratri.",
      type: "Temple Performance"
    }
  ];

  const currentEventsList = activeTab === 'upcoming' ? upcomingEvents : pastEvents;

  return (
    <div className="bg-palm min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto text-center mb-10">
        <h1 className="text-5xl text-maroon mb-6">Events</h1>
        <div className="w-24 h-1 bg-gold mx-auto mb-8"></div>
        <p className="font-sans text-dark text-lg leading-relaxed mb-10">
          Join us in our celebrations, performances, and auspicious beginnings.
        </p>

        {/* Tabs */}
        <div className="flex justify-center space-x-6 mb-12 border-b border-gold/30">
          <button
            className={`pb-4 font-sans uppercase tracking-widest text-sm transition-all duration-300 ${activeTab === 'upcoming' ? 'text-vermilion border-b-2 border-vermilion font-semibold' : 'text-dark hover:text-maroon'}`}
            onClick={() => setActiveTab('upcoming')}
          >
            Upcoming Events
          </button>
          <button
            className={`pb-4 font-sans uppercase tracking-widest text-sm transition-all duration-300 ${activeTab === 'past' ? 'text-vermilion border-b-2 border-vermilion font-semibold' : 'text-dark hover:text-maroon'}`}
            onClick={() => setActiveTab('past')}
          >
            Past Events
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto space-y-8">
        {currentEventsList.map((event, index) => (
          <div key={index} className="bg-white border-l-4 border-vermilion p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex flex-col md:flex-row justify-between md:items-center mb-4 gap-4">
              <div>
                <span className="font-sans text-xs text-gold uppercase tracking-widest font-semibold">{event.type}</span>
                <h3 className="text-2xl text-maroon mt-1">{event.title}</h3>
              </div>
              <div className="text-left md:text-right">
                <p className="font-sans font-semibold text-vermilion">{event.date}</p>
                <p className="font-sans text-sm text-dark">{event.location}</p>
              </div>
            </div>
            <p className="font-sans text-dark leading-relaxed">
              {event.description}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-20">
        <SectionDivider />
      </div>
    </div>
  );
};

export default Events;

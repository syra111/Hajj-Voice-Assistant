import { useState } from 'react';
import HistoryCard from '../components/HistoryCard';

// Mock data for sessions
const mockSessions = [
  {
    id: '1',
    date: 'May 21, 2025 • 9:30 AM',
    summary: 'How to perform Tawaf correctly',
    transcript: 'You asked: "Can you explain how to perform Tawaf correctly?"\n\nAssistant: "Tawaf involves circling the Kaaba seven times in a counterclockwise direction. Begin at the Black Stone, raising your right hand towards it saying \'Bismillah Allahu Akbar\'. Each circuit should be accompanied by dua and dhikr. After completion, offer two rakats of prayer behind Maqam Ibrahim if possible."',
    type: 'ritual'
  },
  {
    id: '2',
    date: 'May 21, 2025 • 10:15 AM',
    summary: 'Dua for entering Masjid al-Haram',
    transcript: 'You asked: "What is the dua for entering Masjid al-Haram?"\n\nAssistant: "The dua for entering Masjid al-Haram is:\n\nاللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ\n\nTranslation: O Allah, open the doors of Your mercy for me.\n\nIt is recommended to enter with your right foot and recite this dua with humility and presence of heart."',
    type: 'dua'
  },
  {
    id: '3',
    date: 'May 22, 2025 • 8:45 AM',
    summary: 'What to do if I miss a step in Hajj',
    transcript: 'You asked: "What should I do if I accidentally miss a step during Hajj?"\n\nAssistant: "If you miss a step in Hajj, the course of action depends on whether it was a rukn (pillar) or wajib (obligatory) element. Missing a rukn requires completion, while missing a wajib element can often be compensated with a dam (sacrifice of an animal). Speak to a scholar on-site for specific guidance based on your situation. Remember that Allah is Most Merciful, and genuine mistakes with repentance are forgiven."',
    type: 'guidance'
  },
  {
    id: '4',
    date: 'May 22, 2025 • 2:30 PM',
    summary: 'Dua to be recited at Arafat',
    transcript: 'You asked: "What is the best dua to recite at Arafat?"\n\nAssistant: "The best dua to recite at Arafat is the one recited by the Prophet Muhammad (peace be upon him):\n\nلَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ\n\nTranslation: There is no deity worthy of worship except Allah alone, Who has no partner. To Him belongs the dominion and to Him belongs all praise, and He is over all things competent.\n\nThis is the best of supplications on the Day of Arafat, and the best that the Prophets before me have said."',
    type: 'dua'
  },
  {
    id: '5',
    date: 'May 23, 2025 • 11:20 AM',
    summary: 'How to perform Jamarat properly',
    transcript: 'You asked: "How do I perform the stoning at Jamarat correctly?"\n\nAssistant: "To perform Jamarat correctly:\n\n1. Collect 7 pebbles (for each day) from Muzdalifah or your camp. Each should be slightly larger than a chickpea.\n2. Face the Jamrah (pillar) with Mecca to your left.\n3. Throw each pebble individually, saying \'Bismillah, Allahu Akbar\' with each throw.\n4. Ensure the pebbles hit the basin around the pillar.\n5. After stoning, move away from the crowd to avoid congestion.\n6. Follow the proper sequence of small, middle, then large Jamrah during the days of Tashreeq.\n\nRemember that the purpose is the remembrance of Allah, not the stoning itself."',
    type: 'ritual'
  }
];

type FilterType = 'all' | 'dua' | 'ritual' | 'guidance';

const HistoryPage = () => {
  const [filter, setFilter] = useState<FilterType>('all');
  
  const filteredSessions = filter === 'all' 
    ? mockSessions 
    : mockSessions.filter(session => session.type === filter);
  
  return (
    <div className="pt-24 pb-16 min-h-screen bg-background-off">
      <div className="container-custom">
        <div className="mb-8 text-center">
          <h1 className="heading-2 mb-2">Your History</h1>
          <p className="text-lg text-gray-600">
            Review your previous sessions and access important information
          </p>
        </div>
        
        <div className="max-w-3xl mx-auto">
          <div className="bg-white p-4 rounded-2xl shadow-sm mb-6">
            <div className="flex flex-wrap gap-2">
              <button 
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  filter === 'all' 
                    ? 'bg-primary text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All Sessions
              </button>
              <button 
                onClick={() => setFilter('dua')}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  filter === 'dua' 
                    ? 'bg-accent text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Duas
              </button>
              <button 
                onClick={() => setFilter('ritual')}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  filter === 'ritual' 
                    ? 'bg-primary text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Rituals
              </button>
              <button 
                onClick={() => setFilter('guidance')}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  filter === 'guidance' 
                    ? 'bg-success text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Guidance
              </button>
            </div>
          </div>
          
          {filteredSessions.length > 0 ? (
            <div>
              {filteredSessions.map(session => (
                <HistoryCard key={session.id} session={session} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500">No sessions found with the selected filter.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HistoryPage;
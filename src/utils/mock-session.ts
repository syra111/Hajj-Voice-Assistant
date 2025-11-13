// This file contains mock data for the Hajj Voice Assistant app
// In a real implementation, this would be replaced by actual API calls

export const mockDuas = [
  {
    id: 'd1',
    name: 'Dua for entering Masjid al-Haram',
    arabic: 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
    translation: 'O Allah, open the doors of Your mercy for me'
  },
  {
    id: 'd2',
    name: 'Dua for Tawaf',
    arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    translation: 'Our Lord, grant us good in this world and good in the Hereafter, and protect us from the torment of the Fire'
  },
  {
    id: 'd3',
    name: 'Dua at Arafat',
    arabic: 'لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
    translation: 'There is no deity worthy of worship except Allah alone, Who has no partner. To Him belongs the dominion and to Him belongs all praise, and He is over all things competent'
  }
];

export const mockUserData = {
  id: 'user123',
  name: 'Ahmed Ibrahim',
  email: 'ahmed@example.com',
  phone: '+1 (555) 123-4567',
  isPaid: true,
  registrationDate: '2025-05-15',
  expiryDate: '2025-07-15'
};

export const getRandomTranscript = () => {
  const transcripts = [
    "To perform Tawaf, you should circle the Kaaba seven times in a counterclockwise direction. Start at the Black Stone, and try to kiss it if possible, though touching it or simply pointing to it is acceptable in crowded conditions.",
    "For Sa'i, you'll walk or jog between the hills of Safa and Marwah seven times. Begin at Safa, recite the appropriate dua, and then proceed to Marwah. This commemorates Hajar's search for water for her son Ismail.",
    "When entering the state of Ihram, men wear two white seamless sheets - one wrapped around the waist and one over the shoulder. Women can wear any modest clothing. Remember to avoid scented products and cutting hair or nails while in Ihram."
  ];
  
  return transcripts[Math.floor(Math.random() * transcripts.length)];
};

export const getRandomDua = () => {
  return mockDuas[Math.floor(Math.random() * mockDuas.length)];
};
export const worstNewsMock = [
  {
    id: "news-1",
    headline: "Global Coffee Reserves Depleted",
    summary: "Due to unprecedented weather patterns, the world's coffee supply has dwindled to a week's worth. Morning routines shattered globally.",
    source: "The Daily Grind",
    sentiment: "Total Disaster",
    image: "https://images.unsplash.com/photo-1511556820780-d912e42b4980?w=800&q=80",
    date: new Date().toISOString()
  },
  {
    id: "news-2",
    headline: "Wi-Fi Now Only Works When You Stand on One Leg",
    summary: "A bizarre solar flare has altered electromagnetic frequencies, requiring humans to perform minor acrobatics for internet connectivity.",
    source: "Tech Crunch",
    sentiment: "Slightly Inconvenient",
    image: "https://images.unsplash.com/photo-1606136968306-bac2da19f24b?w=800&q=80",
    date: new Date().toISOString()
  },
  {
    id: "news-3",
    headline: "Asteroid Approaching: Impact Expected Next Tuesday",
    summary: "Scientists confirm an extinction-level asteroid is on a collision course with Earth. Time to cancel your meetings.",
    source: "Space.com",
    sentiment: "Apocalyptic",
    image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800&q=80",
    date: new Date().toISOString()
  },
  {
    id: "news-4",
    headline: "All Software Subscriptions Increased by 200%",
    summary: "In a coordinated move, every major software company has tripled their monthly fees, rendering digital life unaffordable.",
    source: "The Verge",
    sentiment: "Total Disaster",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80",
    date: new Date().toISOString()
  },
  {
    id: "news-5",
    headline: "Your Favorite Show Canceled After Cliffhanger",
    summary: "The critically acclaimed series ends abruptly, leaving all major plot points unresolved forever.",
    source: "Entertainment Weekly",
    sentiment: "Slightly Inconvenient",
    image: "https://images.unsplash.com/photo-1593006497743-98fe9c687eec?w=800&q=80",
    date: new Date().toISOString()
  }
];

export const fetchWorstNews = async () => {
  // Placeholder for future News API integration
  // e.g. connecting to NewsData.io filtered by sentiment="negative"
  return new Promise((resolve) => {
    setTimeout(() => resolve(worstNewsMock), 1000);
  });
};

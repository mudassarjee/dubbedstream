export interface Movie {
  id: number;
  title: string;
  original_language: string;
  dubbed_languages: string[];
  genre: string;
  year: number;
  rating: number;
  episodes: number;
  poster: string;
  stream_url: string;
}

export const movies: Movie[] = [
  {
    id: 1,
    title: "Dragon Warrior",
    original_language: "Japanese",
    dubbed_languages: ["Hindi", "Urdu", "English"],
    genre: "Anime",
    year: 2024,
    rating: 8.5,
    episodes: 24,
    poster: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&q=80&w=800",
    stream_url: "#"
  },
  {
    id: 2,
    title: "Space Hunters",
    original_language: "English",
    dubbed_languages: ["Hindi", "Urdu"],
    genre: "Sci-Fi",
    year: 2023,
    rating: 8.1,
    episodes: 12,
    poster: "https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?auto=format&fit=crop&q=80&w=800",
    stream_url: "#"
  },
  {
    id: 3,
    title: "Mystic Kingdom",
    original_language: "Korean",
    dubbed_languages: ["Hindi", "English"],
    genre: "Fantasy",
    year: 2024,
    rating: 9.0,
    episodes: 16,
    poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=800",
    stream_url: "#"
  },
  {
    id: 4,
    title: "Shadow Ninja",
    original_language: "Japanese",
    dubbed_languages: ["Hindi", "Urdu", "English"],
    genre: "Action",
    year: 2025,
    rating: 8.8,
    episodes: 20,
    poster: "https://images.unsplash.com/photo-1542051812871-75f808db3945?auto=format&fit=crop&q=80&w=800",
    stream_url: "#"
  },
  {
    id: 5,
    title: "Ocean Legends",
    original_language: "Chinese",
    dubbed_languages: ["Hindi", "English"],
    genre: "Adventure",
    year: 2023,
    rating: 8.3,
    episodes: 18,
    poster: "https://images.unsplash.com/photo-1582967788606-a171c1080cb0?auto=format&fit=crop&q=80&w=800",
    stream_url: "#"
  }
];

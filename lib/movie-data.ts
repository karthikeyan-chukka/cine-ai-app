export type MovieDocument = {
  id: string;
  title: string;
  year: number;
  language: string;
  genres: string[];
  vibes: string[];
  overview: string;
  whyItMatches: string;
  poster: string;
};

export const movieDocuments: MovieDocument[] = [
  {
    id: "bahubali-1",
    title: "Baahubali: The Beginning",
    year: 2015,
    language: "Telugu",
    genres: ["Action", "Epic", "Fantasy"],
    vibes: ["mythic", "grand", "heroic", "spectacle", "royal"],
    overview:
      "A prince raised in secrecy discovers his legacy and steps into a massive kingdom-level conflict.",
    whyItMatches:
      "Perfect when the user wants scale, heroism, and world-building with Telugu grandeur.",
    poster: "/posters/bahubali-1.svg",
  },
  {
    id: "bahubali-2",
    title: "Baahubali 2: The Conclusion",
    year: 2017,
    language: "Telugu",
    genres: ["Action", "Epic", "Drama"],
    vibes: ["emotional", "royal", "revenge", "spectacle", "legendary"],
    overview:
      "The saga continues with betrayal, political tension, and an explosive emotional payoff.",
    whyItMatches:
      "Strong match for viewers asking for big emotion, revenge arcs, and operatic action.",
    poster: "/posters/bahubali-2.svg",
  },
  {
    id: "rrr",
    title: "RRR",
    year: 2022,
    language: "Telugu",
    genres: ["Action", "Adventure", "Drama"],
    vibes: ["rebellious", "friendship", "wild", "crowd-pleasing", "kinetic"],
    overview:
      "Two revolutionaries build a fierce friendship while taking on colonial power with swagger and emotion.",
    whyItMatches:
      "Great for prompts asking for larger-than-life energy, emotion, and explosive action beats.",
    poster: "/posters/rrr.svg",
  },
  {
    id: "kgf-1",
    title: "K.G.F: Chapter 1",
    year: 2018,
    language: "Kannada",
    genres: ["Action", "Crime", "Drama"],
    vibes: ["gritty", "mass", "dark", "rise", "stylized"],
    overview:
      "A ruthless underdog climbs through violence and ambition in the brutal gold fields of Kolar.",
    whyItMatches:
      "Excellent when the user wants a mass-action film that feels rougher and more grounded than fantasy epics.",
    poster: "/posters/kgf-1.svg",
  },
  {
    id: "kantara",
    title: "Kantara",
    year: 2022,
    language: "Kannada",
    genres: ["Action", "Drama", "Folklore"],
    vibes: ["earthy", "spiritual", "rural", "intense", "mythic"],
    overview:
      "A village conflict over land and tradition grows into something primal, spiritual, and fierce.",
    whyItMatches:
      "Best for users asking for regional intensity, folklore energy, and raw grounded emotion.",
    poster: "/posters/kantara.svg",
  },
  {
    id: "vikram",
    title: "Vikram",
    year: 2022,
    language: "Tamil",
    genres: ["Action", "Thriller", "Crime"],
    vibes: ["dark", "slick", "violent", "agent", "tense"],
    overview:
      "A covert operation spirals into a layered action-thriller full of secrets, drugs, and brutal set pieces.",
    whyItMatches:
      "Useful for prompts wanting stylish, hard-edged action with a darker modern feel.",
    poster: "/posters/vikram.svg",
  },
  {
    id: "super-deluxe",
    title: "Super Deluxe",
    year: 2019,
    language: "Tamil",
    genres: ["Drama", "Crime", "Comedy"],
    vibes: ["unpredictable", "bold", "eccentric", "layered", "urban"],
    overview:
      "Multiple strange, risky, and emotionally messy stories collide in a one-of-a-kind mosaic.",
    whyItMatches:
      "A strong fit for users asking for unconventional, edgy, conversation-starting cinema with dark comedic energy.",
    poster: "/posters/super-deluxe.svg",
  },
  {
    id: "96",
    title: "96",
    year: 2018,
    language: "Tamil",
    genres: ["Romance", "Drama"],
    vibes: ["nostalgic", "gentle", "melancholic", "tender", "reflective"],
    overview:
      "Two former lovers reunite years later and relive the ache and beauty of unfinished emotion.",
    whyItMatches:
      "Ideal for prompts asking for soft, heartfelt, nostalgic drama rather than high-intensity spectacle.",
    poster: "/posters/96.svg",
  },
  {
    id: "jersey",
    title: "Jersey",
    year: 2019,
    language: "Telugu",
    genres: ["Drama", "Sports"],
    vibes: ["inspiring", "emotional", "underdog", "grounded", "warm"],
    overview:
      "A failed cricketer in his thirties makes one more attempt to give his son something to believe in.",
    whyItMatches:
      "Best for prompts centered on heart, perseverance, and grounded emotional storytelling.",
    poster: "/posters/jersey.svg",
  },
  {
    id: "jathi-ratnalu",
    title: "Jathi Ratnalu",
    year: 2021,
    language: "Telugu",
    genres: ["Comedy", "Drama"],
    vibes: ["silly", "chaotic", "playful", "youthful", "light"],
    overview:
      "Three naive friends from a small town land in absurd trouble in the city, triggering nonstop comic chaos.",
    whyItMatches:
      "A direct hit for users asking for a light, laugh-out-loud Telugu comedy.",
    poster: "/posters/jathi-ratnalu.svg",
  },
  {
    id: "brochevarevarura",
    title: "Brochevarevarura",
    year: 2019,
    language: "Telugu",
    genres: ["Comedy", "Crime", "Thriller"],
    vibes: ["quirky", "smart", "playful", "twisty", "fun"],
    overview:
      "A group of mismatched youngsters get tangled in a kidnapping plot that unfolds with wit and surprise.",
    whyItMatches:
      "Excellent for users wanting a clever Telugu comedy with crime and youthful energy.",
    poster: "/posters/brochevarevarura.svg",
  },
  {
    id: "mad-max-fury-road",
    title: "Mad Max: Fury Road",
    year: 2015,
    language: "English",
    genres: ["Action", "Adventure", "Thriller"],
    vibes: ["relentless", "gritty", "chaotic", "survival", "adrenaline"],
    overview:
      "A near-nonstop desert chase turns into one of the most visceral and beautifully crafted action films in years.",
    whyItMatches:
      "Great for gritty, high-momentum action prompts where the user wants raw intensity over fantasy polish.",
    poster: "/posters/mad-max.svg",
  },
  {
    id: "dune-part-one",
    title: "Dune",
    year: 2021,
    language: "English",
    genres: ["Sci-Fi", "Drama", "Epic"],
    vibes: ["atmospheric", "epic", "solemn", "visual", "political"],
    overview:
      "A young heir enters a dangerous desert world where prophecy, empire, and survival collide.",
    whyItMatches:
      "Useful for viewers asking for grand visual scale, immersive world-building, and serious tone.",
    poster: "/posters/dune.svg",
  },
];

export const genreOptions = Array.from(
  new Set(movieDocuments.flatMap((movie) => movie.genres)),
).sort();

export const languageOptions = Array.from(
  new Set(movieDocuments.map((movie) => movie.language)),
).sort();

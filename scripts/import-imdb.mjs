import fs from "fs";
import path from "path";
import https from "https";
import zlib from "zlib";
import readline from "readline";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const DATA_DIR = path.join(process.cwd(), "data", "import");
const TOP_RATINGS_PATH = path.join(DATA_DIR, "title.ratings.tsv.gz");
const BASICS_PATH = path.join(DATA_DIR, "title.basics.tsv.gz");
const TOP_RATING_LIMIT = 3000;

const curatedMovies = [
  {
    sourceId: "curated-bahubali-1",
    title: "Baahubali: The Beginning",
    year: 2015,
    language: "Telugu",
    genres: "Action,Epic,Fantasy",
    vibes: "mythic,grand,heroic,spectacle,royal",
    overview: "A prince raised in secrecy discovers his legacy and steps into a massive kingdom-level conflict.",
    whyItMatches: "Perfect when the user wants scale, heroism, and world-building with Telugu grandeur.",
    poster: "/posters/bahubali-1.svg",
    rating: 8.0,
    votes: 150000,
  },
  {
    sourceId: "curated-bahubali-2",
    title: "Baahubali 2: The Conclusion",
    year: 2017,
    language: "Telugu",
    genres: "Action,Epic,Drama",
    vibes: "emotional,royal,revenge,spectacle,legendary",
    overview: "The saga continues with betrayal, political tension, and an explosive emotional payoff.",
    whyItMatches: "Strong match for viewers asking for big emotion, revenge arcs, and operatic action.",
    poster: "/posters/bahubali-2.svg",
    rating: 8.2,
    votes: 120000,
  },
  {
    sourceId: "curated-rrr",
    title: "RRR",
    year: 2022,
    language: "Telugu",
    genres: "Action,Adventure,Drama",
    vibes: "rebellious,friendship,wild,crowd-pleasing,kinetic",
    overview: "Two revolutionaries build a fierce friendship while taking on colonial power with swagger and emotion.",
    whyItMatches: "Great for prompts asking for larger-than-life energy, emotion, and explosive action beats.",
    poster: "/posters/rrr.svg",
    rating: 7.8,
    votes: 200000,
  },
  {
    sourceId: "curated-kgf-1",
    title: "K.G.F: Chapter 1",
    year: 2018,
    language: "Kannada",
    genres: "Action,Crime,Drama",
    vibes: "gritty,mass,dark,rise,stylized",
    overview: "A ruthless underdog climbs through violence and ambition in the brutal gold fields of Kolar.",
    whyItMatches: "Excellent when the user wants a mass-action film that feels rougher and more grounded than fantasy epics.",
    poster: "/posters/kgf-1.svg",
    rating: 8.2,
    votes: 98000,
  },
  {
    sourceId: "curated-kantara",
    title: "Kantara",
    year: 2022,
    language: "Kannada",
    genres: "Action,Drama,Folklore",
    vibes: "earthy,spiritual,rural,intense,mythic",
    overview: "A village conflict over land and tradition grows into something primal, spiritual, and fierce.",
    whyItMatches: "Best for users asking for regional intensity, folklore energy, and raw grounded emotion.",
    poster: "/posters/kantara.svg",
    rating: 8.2,
    votes: 110000,
  },
  {
    sourceId: "curated-vikram",
    title: "Vikram",
    year: 2022,
    language: "Tamil",
    genres: "Action,Thriller,Crime",
    vibes: "dark,slick,violent,agent,tense",
    overview: "A covert operation spirals into a layered action-thriller full of secrets, drugs, and brutal set pieces.",
    whyItMatches: "Useful for prompts wanting stylish, hard-edged action with a darker modern feel.",
    poster: "/posters/vikram.svg",
    rating: 8.3,
    votes: 75000,
  },
  {
    sourceId: "curated-super-deluxe",
    title: "Super Deluxe",
    year: 2019,
    language: "Tamil",
    genres: "Drama,Crime,Comedy",
    vibes: "unpredictable,bold,eccentric,layered,urban",
    overview: "Multiple strange, risky, and emotionally messy stories collide in a one-of-a-kind mosaic.",
    whyItMatches: "A strong fit for users asking for unconventional, edgy, conversation-starting cinema with dark comedic energy.",
    poster: "/posters/super-deluxe.svg",
    rating: 8.3,
    votes: 33000,
  },
  {
    sourceId: "curated-96",
    title: "96",
    year: 2018,
    language: "Tamil",
    genres: "Romance,Drama",
    vibes: "nostalgic,gentle,melancholic,tender,reflective",
    overview: "Two former lovers reunite years later and relive the ache and beauty of unfinished emotion.",
    whyItMatches: "Ideal for prompts asking for soft, heartfelt, nostalgic drama rather than high-intensity spectacle.",
    poster: "/posters/96.svg",
    rating: 8.5,
    votes: 29000,
  },
  {
    sourceId: "curated-jersey",
    title: "Jersey",
    year: 2019,
    language: "Telugu",
    genres: "Drama,Sports",
    vibes: "inspiring,emotional,underdog,grounded,warm",
    overview: "A failed cricketer in his thirties makes one more attempt to give his son something to believe in.",
    whyItMatches: "Best for prompts centered on heart, perseverance, and grounded emotional storytelling.",
    poster: "/posters/jersey.svg",
    rating: 8.5,
    votes: 25000,
  },
  {
    sourceId: "curated-jathi-ratnalu",
    title: "Jathi Ratnalu",
    year: 2021,
    language: "Telugu",
    genres: "Comedy,Drama",
    vibes: "silly,chaotic,playful,youthful,light",
    overview: "Three naive friends from a small town land in absurd trouble in the city, triggering nonstop comic chaos.",
    whyItMatches: "A direct hit for users asking for a light, laugh-out-loud Telugu comedy.",
    poster: "/posters/jathi-ratnalu.svg",
    rating: 7.3,
    votes: 12000,
  },
  {
    sourceId: "curated-brochevarevarura",
    title: "Brochevarevarura",
    year: 2019,
    language: "Telugu",
    genres: "Comedy,Crime,Thriller",
    vibes: "quirky,smart,playful,twisty,fun",
    overview: "A group of mismatched youngsters get tangled in a kidnapping plot that unfolds with wit and surprise.",
    whyItMatches: "Excellent for users wanting a clever Telugu comedy with crime and youthful energy.",
    poster: "/posters/brochevarevarura.svg",
    rating: 8.0,
    votes: 9000,
  },
  {
    sourceId: "curated-3-idiots",
    title: "3 Idiots",
    year: 2009,
    language: "Hindi",
    genres: "Comedy,Drama",
    vibes: "funny,warm,inspiring,friendship,campus",
    overview: "Three engineering students challenge pressure-filled education with humor, friendship, and heart.",
    whyItMatches: "A core Hindi pick for users wanting comedy with emotion, warmth, and big rewatch value.",
    poster: null,
    rating: 8.4,
    votes: 430000,
  },
  {
    sourceId: "curated-dangal",
    title: "Dangal",
    year: 2016,
    language: "Hindi",
    genres: "Drama,Sports,Biography",
    vibes: "inspiring,emotional,grounded,family,triumph",
    overview: "A former wrestler trains his daughters to become world-class champions against all expectations.",
    whyItMatches: "Strong Hindi choice for grounded emotional sports drama with mainstream appeal.",
    poster: null,
    rating: 8.3,
    votes: 220000,
  },
  {
    sourceId: "curated-znmd",
    title: "Zindagi Na Milegi Dobara",
    year: 2011,
    language: "Hindi",
    genres: "Comedy,Drama,Adventure",
    vibes: "breezy,friendship,travel,modern,feel-good",
    overview: "A road trip across Spain pushes three friends to confront fear, regret, and what makes life worth living.",
    whyItMatches: "Great for users asking for stylish Hindi feel-good cinema with humor and friendship.",
    poster: null,
    rating: 8.2,
    votes: 95000,
  },
  {
    sourceId: "curated-andhadhun",
    title: "Andhadhun",
    year: 2018,
    language: "Hindi",
    genres: "Crime,Thriller,Comedy",
    vibes: "twisty,clever,dark,playful,unpredictable",
    overview: "A pianist pretending to be blind gets pulled into a chain of crimes, lies, and brilliantly escalating chaos.",
    whyItMatches: "Excellent Hindi pick when the user wants a smart, darkly funny thriller.",
    poster: null,
    rating: 8.2,
    votes: 110000,
  },
  {
    sourceId: "curated-queen",
    title: "Queen",
    year: 2013,
    language: "Hindi",
    genres: "Comedy,Drama",
    vibes: "uplifting,funny,independent,warm,coming-of-age",
    overview: "After her wedding falls apart, a young woman takes her honeymoon trip alone and discovers a freer version of herself.",
    whyItMatches: "A strong Hindi recommendation for light humor, self-discovery, and warmth.",
    poster: null,
    rating: 8.1,
    votes: 70000,
  },
  {
    sourceId: "curated-mad-max-fury-road",
    title: "Mad Max: Fury Road",
    year: 2015,
    language: "English",
    genres: "Action,Adventure,Thriller",
    vibes: "relentless,gritty,chaotic,survival,adrenaline",
    overview: "A near-nonstop desert chase turns into one of the most visceral and beautifully crafted action films in years.",
    whyItMatches: "Great for gritty, high-momentum action prompts where the user wants raw intensity over fantasy polish.",
    poster: "/posters/mad-max.svg",
    rating: 8.1,
    votes: 1100000,
  },
  {
    sourceId: "curated-dune",
    title: "Dune",
    year: 2021,
    language: "English",
    genres: "Sci-Fi,Drama,Epic",
    vibes: "atmospheric,epic,solemn,visual,political",
    overview: "A young heir enters a dangerous desert world where prophecy, empire, and survival collide.",
    whyItMatches: "Useful for viewers asking for grand visual scale, immersive world-building, and serious tone.",
    poster: "/posters/dune.svg",
    rating: 8.0,
    votes: 900000,
  },
];

function ensureDir() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

function download(url, destination) {
  return new Promise((resolve, reject) => {
    if (fs.existsSync(destination)) {
      resolve();
      return;
    }

    const file = fs.createWriteStream(destination);
    https.get(url, (response) => {
      if (response.statusCode !== 200) {
        reject(new Error(`Download failed for ${url}: ${response.statusCode}`));
        return;
      }

      response.pipe(file);
      file.on("finish", () => {
        file.close(resolve);
      });
    }).on("error", (error) => {
      fs.unlink(destination, () => reject(error));
    });
  });
}

async function getTopRatedIds(limit) {
  const top = [];
  const input = fs.createReadStream(TOP_RATINGS_PATH).pipe(zlib.createGunzip());
  const rl = readline.createInterface({ input, crlfDelay: Infinity });
  let headerSkipped = false;

  for await (const line of rl) {
    if (!headerSkipped) {
      headerSkipped = true;
      continue;
    }

    const [tconst, averageRating, numVotes] = line.split("\t");
    const votes = Number(numVotes);
    const rating = Number(averageRating);

    if (!tconst || !Number.isFinite(votes) || votes < 8000) {
      continue;
    }

    const item = { tconst, rating, votes, score: votes * (rating / 10) };

    if (top.length < limit * 4) {
      top.push(item);
      top.sort((a, b) => b.score - a.score);
      continue;
    }

    if (item.score > top[top.length - 1].score) {
      top[top.length - 1] = item;
      top.sort((a, b) => b.score - a.score);
    }
  }

  return top.slice(0, limit * 4);
}

async function getMoviesFromBasics(topRated, limit) {
  const ratingMap = new Map(topRated.map((item) => [item.tconst, item]));
  const selected = [];
  const input = fs.createReadStream(BASICS_PATH).pipe(zlib.createGunzip());
  const rl = readline.createInterface({ input, crlfDelay: Infinity });
  let headerSkipped = false;

  for await (const line of rl) {
    if (!headerSkipped) {
      headerSkipped = true;
      continue;
    }

    const [tconst, titleType, primaryTitle, , isAdult, startYear, , runtimeMinutes, genres] = line.split("\t");

    if (!ratingMap.has(tconst)) {
      continue;
    }

    if (titleType !== "movie" || isAdult !== "0" || !primaryTitle || genres === "\\N") {
      continue;
    }

    const ratingInfo = ratingMap.get(tconst);
    selected.push({
      sourceId: tconst,
      title: primaryTitle,
      year: startYear !== "\\N" ? Number(startYear) : null,
      language: null,
      genres,
      vibes: null,
      overview: runtimeMinutes !== "\\N"
        ? `Imported IMDb title. Runtime: ${runtimeMinutes} minutes. Genres: ${genres.replace(/,/g, ", ")}.`
        : `Imported IMDb title. Genres: ${genres.replace(/,/g, ", ")}.`,
      whyItMatches: `Matched from the expanded IMDb-backed catalog using query, genres, and popularity signals.`,
      poster: null,
      rating: ratingInfo?.rating ?? null,
      votes: ratingInfo?.votes ?? null,
    });

    if (selected.length >= limit) {
      break;
    }
  }

  return selected;
}

function prepareMovie(movie) {
  const searchText = [
    movie.title,
    movie.language ?? "",
    movie.genres,
    movie.vibes ?? "",
    movie.overview ?? "",
    movie.whyItMatches ?? "",
  ].join(" ");

  return {
    ...movie,
    searchText,
  };
}

async function main() {
  ensureDir();

  console.log("Downloading IMDb datasets if needed...");
  await download("https://datasets.imdbws.com/title.ratings.tsv.gz", TOP_RATINGS_PATH);
  await download("https://datasets.imdbws.com/title.basics.tsv.gz", BASICS_PATH);

  console.log("Selecting top-rated catalog entries...");
  const topRated = await getTopRatedIds(TOP_RATING_LIMIT);
  const importedMovies = await getMoviesFromBasics(topRated, TOP_RATING_LIMIT);

  const allMovies = [...curatedMovies.map(prepareMovie), ...importedMovies.map(prepareMovie)];

  console.log(`Writing ${allMovies.length} movies to the database...`);
  await prisma.movie.deleteMany();
  await prisma.movie.createMany({
    data: allMovies,
  });

  console.log(`Done. Catalog now contains ${allMovies.length} movies.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const apiKey = process.env.OMDB_API_KEY;

if (!apiKey) {
  console.error("Missing OMDB_API_KEY in .env");
  process.exit(1);
}

function omdbRequest(url) {
  return fetch(url).then(async (response) => {
    if (!response.ok) {
      throw new Error(`OMDb request failed with status ${response.status}`);
    }

    return response.json();
  });
}

async function lookupPoster(movie) {
  if (movie.sourceId?.startsWith("tt")) {
    const byId = await omdbRequest(`https://www.omdbapi.com/?i=${movie.sourceId}&apikey=${apiKey}`);
    if (byId?.Response === "True" && byId.Poster && byId.Poster !== "N/A") {
      return byId.Poster;
    }
  }

  const params = new URLSearchParams({
    t: movie.title,
    apikey: apiKey,
  });

  if (movie.year) {
    params.set("y", String(movie.year));
  }

  const byTitle = await omdbRequest(`https://www.omdbapi.com/?${params.toString()}`);
  if (byTitle?.Response === "True" && byTitle.Poster && byTitle.Poster !== "N/A") {
    return byTitle.Poster;
  }

  return null;
}

async function main() {
  const movies = await prisma.movie.findMany({
    where: {
      OR: [{ poster: null }, { poster: "" }],
    },
    orderBy: [{ votes: "desc" }, { rating: "desc" }],
    take: 1200,
  });

  console.log(`Checking ${movies.length} movies for missing posters...`);

  let updated = 0;
  let checked = 0;

  for (const movie of movies) {
    checked += 1;

    try {
      const poster = await lookupPoster(movie);

      if (poster) {
        await prisma.movie.update({
          where: { id: movie.id },
          data: { poster },
        });
        updated += 1;
      }
    } catch (error) {
      console.error(`Poster lookup failed for ${movie.title}:`, error instanceof Error ? error.message : error);
    }

    if (checked % 25 === 0) {
      console.log(`Processed ${checked}/${movies.length} - updated ${updated}`);
    }
  }

  console.log(`Poster enrichment complete. Updated ${updated} movies.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
const key = process.env.TMDB_API_KEY;

async function test(url, label) {
  const r = await fetch(url, {
    headers: { Authorization: 'Bearer ' + key }
  });
  const d = await r.json();
  const results = d.results ?? [];
  const withDate = results.filter(m => m.release_date);
  const withPoster = results.filter(m => m.poster_path);
  console.log(`${label}: status=${r.status}, results=${results.length}, with_release_date=${withDate.length}, with_poster=${withPoster.length}`);
}

const today = '2026-07-21';

await test(`https://api.themoviedb.org/3/discover/movie?language=ar-SA&page=1&sort_by=popularity.desc&watch_region=SA&with_origin_country=US&primary_release_date.lte=${today}`, 'discover movie ar-SA with params');
await test(`https://api.themoviedb.org/3/discover/tv?language=ar-SA&page=1&sort_by=popularity.desc&watch_region=SA&with_origin_country=US&first_air_date.lte=${today}`, 'discover tv ar-SA with params');
await test(`https://api.themoviedb.org/3/discover/movie?language=en-US&page=1&sort_by=popularity.desc&watch_region=SA&with_origin_country=US&primary_release_date.lte=${today}`, 'discover movie en-US with params');

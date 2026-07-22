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
  if (results.length > 0) {
    console.log('  sample:', JSON.stringify({ id: results[0].id, title: results[0].title, release_date: results[0].release_date, poster_path: results[0].poster_path?.slice(0, 20) }));
  }
}

await test('https://api.themoviedb.org/3/trending/movie/day?language=ar-SA&page=1', 'trending/movie ar-SA');
await test('https://api.themoviedb.org/3/trending/movie/day?language=en-US&page=1', 'trending/movie en-US');
await test('https://api.themoviedb.org/3/discover/movie?language=ar-SA&page=1&sort_by=popularity.desc', 'discover/movie ar-SA');

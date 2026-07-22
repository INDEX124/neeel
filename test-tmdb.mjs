const key = process.env.TMDB_API_KEY;
console.log('key starts with:', key?.slice(0, 20));

const r = await fetch('https://api.themoviedb.org/3/trending/movie/day?language=ar-SA&page=1', {
  headers: { Authorization: 'Bearer ' + key }
});
const d = await r.json();
console.log('status:', r.status);
console.log('results:', d.results?.length ?? 'undefined');
console.log('errors:', JSON.stringify(d).slice(0, 500));

// Lightweight module pictograms. Keep the eight illustrated headers identical
// without importing the full region menus and their clinical data on startup.
const icons = {
  'brain': ['#7db7ff', '<path d="M24 7C18 2 9 6 8 13c-5 3-6 11-2 15-1 8 5 14 12 13 3 2 6 0 6-4 0 4 3 6 6 4 7 1 13-5 12-13 4-4 3-12-2-15-1-7-10-11-16-6zM24 7v30M9 14c4-1 7 1 8 5m-11 9c4-3 8-3 11 0m-1 11c-2-5 0-9 5-10m-4-19c-1 4 1 6 4 7M39 14c-4-1-7 1-8 5m11 9c-4-3-8-3-11 0m1 11c2-5 0-9-5-10m4-19c1 4-1 6-4 7"/>'],
  'orbits': ['#71c9ed', '<path d="M4 24Q24 3 44 24Q24 45 4 24Z"/><circle cx="24" cy="24" r="9"/><circle cx="24" cy="24" r="3"/>'],
  'shoulder': ['#7db7ff', '<path d="M8 7l15 8-2 8-10 5L7 42M23 15c6-7 17-3 18 5 1 7-3 11-9 13l2 9m-7-14-3 14"/><path d="M8 7h21l10 5M13 10l10 7m9-6 6 4"/>'],
  'wrist': ['#7db7ff', '<path d="M10 5v14l6 5 5-5V5m10 0v14l6 4 3-4V5M9 30l8-5 8 5-3 8H11zM26 30l7-5 9 5-4 8H28zM14 40v4m18-4v4"/>'],
  'knee': ['#70d6ca', '<path d="M18 7v9q-12 14 4 9q16 5 6-10V7M13 30h20l-5 5v6M19 41v-6z"/>'],
  'male-pelvis': ['#85baff', '<path d="M23 11C15 2 4 6 5 17c1 7 7 12 10 19l4 5 5-7 5 7 4-5c3-7 9-12 10-19C44 6 33 2 25 11M18 10l6 7 6-7M18 34h12"/><ellipse cx="14" cy="29" rx="4" ry="6"/><ellipse cx="34" cy="29" rx="4" ry="6"/><ellipse cx="24" cy="26" rx="5" ry="3"/>'],
  'female-pelvis': ['#d7a9e9', '<path d="M14 10q10 6 20 0l-3 15q-2 6-5 8v10h-4V33q-3-2-5-8zM14 12Q6 4 5 17m29-5q8-8 9 5"/><ellipse cx="7" cy="20" rx="4" ry="6"/><ellipse cx="41" cy="20" rx="4" ry="6"/>'],
  'bones': ['#88dccc', '<path d="M17 16a6 6 0 1 1 7-9 6 6 0 1 1 7 9v16a6 6 0 1 1-7 9 6 6 0 1 1-7-9Z"/><path d="M22 16v16m5-16v16"/>'],
  'temporal-bone': ['#c6abff', '<path d="M10 19C9 9 18 4 26 6c11 2 15 14 8 23l-5 6c-2 3-2 7-8 7-4 0-7-3-7-7M16 19a8 8 0 1 1 15 4l-5 6M16 19c6-1 9 2 8 6s-6 3-5 7"/>'],
  'spine': ['#8bd9c5', '<path d="M18 5l13 3-1 6-14-3zM15 15l14 3-1 6-14-3zM14 25l14 3 2 5-15-1zM16 36l15 1 2 6-14-1zM31 11l6-1m-8 11 6-1m-6 10 6-2m-3 12 6-3"/>'],
  'face-neck': ['#f4ac87', '<path d="M14 41l2-7C3 23 10 6 24 6c9 0 13 6 12 14l5 8h-5l-1 6q0 3-7 2v6M30 20h2M22 22c-4-5-8 1-3 5M18 32l5 9"/>'],
  'elbow': ['#8bd9c5', '<path d="M12 6v15c0 3-5 5-4 10a6 6 0 1 0 11-4l-1-6V6M7 36q2 6 12 5l22-4M22 34l19-3M23 29l-1-6 19-1M12 30h2"/>'],
  'hip': ['#f4ac87', '<path d="M11 7q4 5 11 3c13-5 23 10 16 21l-4 9M12 41v-8l9-7a8 8 0 1 1 7 6l-7 6v3M12 33l-4-1-2 9"/>'],
  'abdomen': ['#ffad81', '<path d="M6 26C6 13 11 9 24 10l15 4q6 2 1 8l-9 5-8 1-11 9q-6 3-6-4ZM25 11q-5 7-2 17M28 32q0 8 6 8t4-11"/>'],
  'breast': ['#f2a6bd', '<path d="M6 16q5-2 8-10m20 0q3 8 8 10M6 16v9c0 11 13 12 16 3l2-8 2 8c3 9 16 8 16-3v-9M10 34v7m28-7v7M13 25h1m20 0h1"/>'],
  'foot': ['#c6abff', '<path d="M13 6v14C12 26 5 31 7 37q2 6 11 3c9-3 14 2 22-1 4-2 3-6-1-7-8-2-12-5-16-12V6M16 24a3 3 0 1 0 6 0 3 3 0 1 0-6 0M15 33q5-3 12-1"/>'],
  'upper-limb': ['#8dc9ff', '<path d="M8 16l5-9h9l3 5-4 4-5-2-2 12q5-7 12-3c8-8 17-2 16 9-5 9-25 12-35 5-3-3-1-13 1-21ZM14 26l3 3m9-6 3 3"/>'],
  'lower-limb': ['#8bd9c5', '<path d="M13 6l4 14q-4 6 1 14v5q0 3 4 3h15q3-4-4-6l-7-3 3-11q2-4-1-8L26 6M20 20q4-3 8 0M23 25l-1 8"/>'],
};
export function homeIcon(id) {
  if (!Object.prototype.hasOwnProperty.call(icons, id)) return null;
  const [color, drawing] = icons[id];
  return 'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect x="1" y="1" width="46" height="46" rx="12" fill="#101d2b"/><g color="'+color+'" fill="none" stroke="'+color+'" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'+drawing+'</g></svg>');
}

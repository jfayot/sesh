const paths={
  map:'M3 5.5 9 3l6 2.5L21 3v15.5L15 21l-6-2.5L3 21z M9 3v15.5 M15 5.5V21',
  book:'M12 6c-3-2-6-2.5-10-1v14c4-1.5 7-1 10 1 3-2 6-2.5 10-1V5c-4-1.5-7-1-10 1v14',
  target:'M21 12a9 9 0 1 1-9-9 9 9 0 0 1 9 9ZM17 12a5 5 0 1 1-5-5 5 5 0 0 1 5 5ZM13 12a1 1 0 1 1-1-1 1 1 0 0 1 1 1Z',
  cards:'M6 4h11a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm3 4h5m-5 4h3 M8 1.5h11.5A2.5 2.5 0 0 1 22 4v13',
  layers:'m2 8 10-5 10 5-10 5z M2 12l10 5 10-5 M2 16l10 5 10-5',
  mark:'M5 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16l-7-4.5L5 21z',
  chart:'M4 20v-7a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v7z M10 20V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v15z M16 20V9a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v11z',
  help:'M22 12a10 10 0 1 1-10-10 10 10 0 0 1 10 10ZM8.8 9a3.3 3.3 0 1 1 5.2 2.7c-1.5 1-2 1.2-2 2.7M12 18v-.3',
  gear:'M9.3 4.2 10 2h4l.7 2.2 1.9 1.1 2.4-.4 2 3.4-1.5 1.8v3.8l1.5 1.8-2 3.4-2.4-.4-1.9 1.1L14 22h-4l-.7-2.2-1.9-1.1-2.4.4-2-3.4 1.5-1.8v-3.8L3 8.3l2-3.4 2.4.4z M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0Z',
  clock:'M21.5 12a9.5 9.5 0 1 1-9.5-9.5 9.5 9.5 0 0 1 9.5 9.5ZM12 6.5V12l3.5 2',
  play:'M6.5 4.3c0-1 .9-1.5 1.8-.9l12 7.6q1.4 1 0 2l-12 7.6c-.9.6-1.8.1-1.8-.9z',
  menu:'M3 6h18M3 12h18M3 18h18',
  x:'M5 5l14 14m0-14L5 19',
  check:'m4 12 5 5L20 6',
  search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
  down:'m6 9 6 6 6-6',
  rotate:'M4 5v6h6M4 11a8 8 0 1 1 2 7',
  flip:'M12 2v20M3 7l5-3v16l-5-3zM21 7l-5-3v16l5-3z',
  pen:'m15 5 4 4M4 16 17 3q1-1 2 0l2 2q1 1 0 2L8 20l-5 1z',
  museum:'M2 9h20L12 3 2 9ZM3 21h18M5 18h14M6 9v9m6-9v9m6-9v9',
  expand:'M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6',
  info:'M22 12a10 10 0 1 1-10-10 10 10 0 0 1 10 10ZM12 11v6M12 7v.35',
  trash:'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7',
  trophy:'M6 3h12v5q0 8-6 8T6 8ZM6 5H2q0 8 5 8M18 5h4q0 8-5 8M12 16v5m-5 0h10',
  flower:'M12 11Q12 7 2 5q0 13 10 14 10-1 10-14-10 2-10 6ZM12 19Q2 12 12 2q10 10 0 17ZM4 20h16'
};
const filled={
  flame:'<path fill="#ed8235" d="M12 1.4c1 5.4 5 6.4 5 10 1.3-.9 2-2.2 2-3.1 6.5 11.6-3.4 15-7 14.4C6.5 22.7.3 18 4.1 10c.5 1.3 1.3 2 2.1 2.2C5.4 8.6 9.8 6.7 12 1.4Z"/><path fill="#ffca68" d="M12.1 11.7c-.2 3.2-4.1 4.2-4.1 7.1 0 5 8.4 5 8.4-.4 0-2.2-1.9-3.4-4.3-6.7Z"/>',
  bolt:'<path d="M14.4 1 3.8 13.5h7.1L9.6 23l10.6-13.2h-7.3Z" fill="#f3b537" stroke="#e9a324" stroke-width="1.6" stroke-linejoin="round"/>',
  star:'<path d="m12 2 3 6.2 6.9 1-5 4.8 1.2 6.8-6.1-3.2-6.1 3.2L7 14 2 9.2l7-1z" fill="#d89c40" stroke="#d89c40"/>'
};
export function icon(name,size=20,solid=false) {
  return `<svg aria-hidden="true" focusable="false" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${solid?'currentColor':'none'}" stroke-linecap="round" stroke-linejoin="round">${filled[name]||`<path d="${paths[name]}" stroke="currentColor" stroke-width="1.8"/>`}</svg>`;
}
export function rank(level) {
  const bars=[0,1,2,3].map(i=>`<rect x="${i*5+1}" y="${14-i*4}" width="3.3" height="${5+i*4}" rx=".8" opacity="${i<=level?1:.22}"/>`);
  return `<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">${bars.join('')}</svg>`;
}


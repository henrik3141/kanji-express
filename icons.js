const paths = {
  pause:'M8 5v14H6V5zM18 5v14h-2V5z', play:'M6 4v16l13-8z',
  kanji:'M4 10V5h16v5M12 2v3M8 9h8l-4 4v7q0 2-4 1M3 15h18',
  rref:'M6 3H3v18h3M18 3h3v18h-3M8 8h1m6 0h1m-8 8h1m6 0h1',
  practice: 'M8 6h8c3 0 4 1 5 6l1 5c.3 3-2.6 4-4.4 2L15 16H9l-2.6 3C4.6 21 1.7 20 2 17l1-5c1-5 2-6 5-6ZM6 11.5h4M8 9.5v4M15 12h.01M18 10h.01',
  bank: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  progress:'M4 20v-6h3v6zM10.5 20V9h3v11zm6.5 0V4h3v16z',
  volume:'M3 9h4l5-4v14l-5-4H3zM16 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12',
  mute:'M3 9h4l5-4v14l-5-4H3zM16 9l5 6m0-6-5 6',
  layers:'m2 8 10-5 10 5-10 5ZM2 12l10 5 10-5M2 16l10 5 10-5',
  down:'m6 9 6 6 6-6', right:'m9 6 6 6-6 6',
  save:'M5 5q0-2 2-2h10q2 0 2 2v16l-7-4.6L5 21Z',
  arrow:'M3 12h18m-7-7 7 7-7 7',
  bulb:'M9 17c0-4-4-3-4-9a7 7 0 0 1 14 0c0 6-4 5-4 9zm1 4h4',
  flag:'M5 21V4q4-2 7 0t8 0v10q-5 2-8 0t-7 0',
  pin:'M20 10q0 5-8 12-8-7-8-12a8 8 0 0 1 16 0ZM14.7 10a2.7 2.7 0 1 1-5.4 0 2.7 2.7 0 0 1 5.4 0',
  check:'m4 12 5 5L20 6', cross:'m6 6 12 12m0-12L6 18',
  search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6',
  write:'m15 5 4 4M3 21l5-1L21 7q2-2-4-5L4 15Z',
  settings:'M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0M17 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
  math:'M5 5h6M8 2v6m6-3h6M5 15l5 5m0-5-5 5m9-4h6m-6 4h6',
  repeat:'M3 12a9 9 0 1 1 2 6M3 5v7h7',
  campus:'M2 9 12 3l10 6H2Zm2 12h16M6 12v6m6-6v6m6-6v6'
};
const color = {
  saved:'<path fill="currentColor" d="'+paths.save+'"/>',
  fire:'<path fill="#ff7e36" stroke="#ef6b25" stroke-width="1.1" d="M10 1.5q6 3 5.9 9.4Q18 9.6 18 7.7c9 10-2.2 18.5-10 13.7-4-2-6-7-3-12q.5 2 2 2.6C6 7 11 6 10 1.5Z"/><path fill="#ffd457" stroke="none" d="M12 12c-1 3-4 4-3.5 7a3.8 3.8 0 0 0 7.5-.6c0-2-1.5-4-4-6.4Z"/>',
  star:'<path fill="#ffc544" stroke="#eda627" stroke-width="1.3" d="M10.9 3.4q1.1-2.2 2.2 0l2.4 4.8 5.4.7q2.2.4.6 2L17.6 15l.9 5.4q.4 2.2-1.5 1.2l-5-2.6-5 2.6q-1.9 1-1.5-1.2l.9-5.4-3.9-4q-1.6-1.7.6-2l5.4-.8Z"/><path stroke="#ffed99" d="m10.3 10 1.6-3.4"/>',
  train:'<g stroke="none"><path d="M4 23l4-5h8l4 5h-3l-1-1H8l-1 1Z" fill="#f5f2dc"/><rect x="3.5" y="1" width="17" height="18.5" rx="4" fill="#ffca52" stroke="#fff4c1" stroke-width="1"/><rect x="5.8" y="6" width="12.4" height="7" rx="1.2" fill="#134b4b"/><path stroke="#ffcc5d" stroke-width="1.1" d="M12 6v7"/><path stroke="white" d="M10 3.6h4"/><circle cx="7.6" cy="16.2" r="1.5" fill="white"/><circle cx="16.4" cy="16.2" r="1.5" fill="white"/></g>'
};
export function icon(name, size=20) {
  const shape = color[name] || '<path d="'+paths[name]+'"/>';
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" aria-hidden="true">${shape}</svg>`;
}

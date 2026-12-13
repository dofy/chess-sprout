// Edge coordinates double as corners so every rank and file stays legible.
type Edges = { rank: boolean; file: boolean }

export function Origin({ rank, file }: Edges) {
  return (
    <svg className="move-mark move-origin" viewBox="0 0 100 100" aria-hidden="true" fill="none">
      <circle cx="50" cy="50" r="44" fill="#ffd36566" stroke="#71421e" strokeWidth="8" />
      <circle cx="50" cy="50" r="44" stroke="#ffb716" strokeWidth="5" />
      <path d="M15 23A44 44 0 0 1 85 23" stroke="#ffe794" strokeWidth="2.75" strokeLinecap="round" />
      <g fill="#ffca3d" stroke="#814712" strokeWidth="3" strokeLinejoin="round">
        {!rank && <path d="M15 7 23 15 15 23 7 15Z" />}
        <path d="M85 7 93 15 85 23 77 15Z M15 77 23 85 15 93 7 85Z" />
        {!file && <path d="M85 77 93 85 85 93 77 85Z" />}
      </g>
    </svg>
  )
}

export function Target({ occupied, rank, file }: Edges & { occupied: boolean }) {
  const corners = occupied
    ? [
        rank ? '' : 'M26 8H14Q8 8 8 14V26',
        'M74 8H86Q92 8 92 14V26 M8 74V86Q8 92 14 92H26',
        file ? '' : 'M74 92H86Q92 92 92 86V74',
      ].join(' ')
    : 'M37 19H25Q19 19 19 25V37 M63 19H75Q81 19 81 25V37 M19 63V75Q19 81 25 81H37 M63 81H75Q81 81 81 75V63'
  return (
    <svg
      className="move-mark move-target"
      viewBox="0 0 100 100"
      aria-hidden="true"
      strokeLinecap="round"
    >
      {!occupied && <circle cx="50" cy="50" r="38" fill="#34bc902e" />}
      <path d={corners} fill="none" stroke="#fffced" strokeWidth="13" />
      <path d={corners} fill="none" stroke="#05765e" strokeWidth="7.5" />
      {!occupied && (
        <g strokeLinejoin="round">
          <path d="M50 29 71 50 50 71 29 50Z" fill="#ffbc27" stroke="#fffced" strokeWidth="11" />
          <path d="M50 29 71 50 50 71 29 50Z" fill="#ffbc27" stroke="#80451e" strokeWidth="4.5" />
          <path d="M36 50 50 36 64 50 50 45Z" fill="#fff4a9" />
          <path d="M36 50 50 64 64 50 50 56Z" fill="#ed8316" />
        </g>
      )}
    </svg>
  )
}

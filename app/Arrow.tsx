// SVG, bukan karakter ↗: iOS menampilkan karakter itu sebagai emoji.
export default function Arrow({down = false}: {down?: boolean}) {
  return <svg className="arrow" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={down ? 'M5 5 19 19M8 19h11V8' : 'M5 19 19 5M8 5h11v11'}/>
  </svg>
}

// SVG, bukan karakter panah: iOS menampilkan karakter itu sebagai emoji.
const paths = {
  up: 'M5 19 19 5M8 5h11v11',
  down: 'M5 5 19 19M8 19h11V8',
  sideways: 'M2 12h20M7 7l-5 5 5 5M17 7l5 5-5 5',
}
export default function Arrow({to = 'up'}: {to?: keyof typeof paths}) {
  return <svg className="arrow" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={paths[to]}/>
  </svg>
}

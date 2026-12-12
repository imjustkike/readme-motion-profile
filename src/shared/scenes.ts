type Logo = (x: number, y: number, width: number, color: string) => string
type Scene = { es: boolean; dark: boolean; role: string; logo: Logo }
const repeat = (n: number, draw: (index: number) => string) =>
  Array.from({ length: n }, (_, i) => draw(i)).join('')
const motion = (rules: string, keyframes: string) =>
  `<style>@media(prefers-reduced-motion:no-preference){${rules}}${keyframes}</style>`
const gradient = (top: string, bottom: string) =>
  `<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs>`
function pixels({ dark, role }: Scene) {
  const ink = dark ? '#fff5ce' : '#241b51'
  const letters = [
    '10001/10010/10100/11000/10100/10010/10001',
    '11111/00100/00100/00100/00100/00100/11111',
    '10001/10010/10100/11000/10100/10010/10001',
    '11111/10000/10000/11110/10000/10000/11111',
  ]
  const name = letters
    .map((letter, i) =>
      letter
        .split('/')
        .map((row, y) =>
          [...row]
            .map((c, x) => (c === '1' ? `M${(i * 6 + x) * 14} ${14 * y}h14v14h-14Z` : ''))
            .join(''),
        )
        .join(''),
    )
    .join('')
  return `${motion('.jump{animation:hop 2s steps(8) infinite}.coin{animation:spin 1s steps(4) infinite;transform-box:fill-box;transform-origin:center}', '@keyframes hop{0%,75%,100%{transform:none}32%,40%{transform:translateY(-65px)}}@keyframes spin{50%{transform:scaleX(.25)}}')}
 ${gradient(dark ? '#1e154f' : '#74dafb', dark ? '#884490' : '#ffe6af')}
 <g shape-rendering="crispEdges">
 <rect width="800" height="290" fill="url(#sky)"/>
 <circle cx="658" cy="106" r="66" fill="#ffe49c"/>
 ${repeat(2, (j) => `<path fill="${j ? '#42357a' : '#9577cd'}" d="M0 290${repeat(40, (i) => `V${(j ? 217 : 182) + Math.round(4 * Math.sin(i * 0.6 + j)) * 9}h20`)}V290Z"/>`)}
 <path transform="translate(40 73)" d="${name}" fill="#b35091"/>
 <path transform="translate(34 67)" d="${name}" fill="${ink}"/>
 <g fill="#fff3cd">${repeat(3, (i) => `<path transform="translate(${400 + i * 132} ${i % 2 ? 34 : 73})" d="M0 12h14V4h15V0h19v10h15v9H0Z"/>`)}</g>
 ${repeat(20, (i) => `<path fill="#34204c" stroke="#674690" stroke-width="3" d="M${i * 40} 250h40v40h-40Z"/><path fill="#65e197" d="M${i * 40} 247h40v10h-8v6h-8v-6h-24Z"/>`)}
 <g transform="translate(592 184)"><g class="jump"><path fill="#241b51" d="M0 63V18h6V0h12v6h6v12h24V6h6V0h12v18h6v33h12V39h6v18H72v6Z"/><path fill="#ffb05e" d="M6 57V24h6V12h6v12h36V12h6v12h6v33Z"/><path d="M18 30h6v12h-6Zm30 0h6v12h-6Z" fill="#241b51"/><path fill="white" d="M30 42h12v12H30Z"/></g></g>
 <path class="coin" fill="#ffce39" stroke="#8c5122" stroke-width="5" d="M619 73h18v6h6v22h-6v6h-18v-6h-6V79h6Z"/>
 </g><g font-family="monospace" font-size="21" font-weight="bold"><text x="34" y="39" fill="${ink}">01 / MADRID</text><rect x="26" y="191" width="344" height="41" fill="#241b51"/><text x="38" y="219" fill="white">${role.toUpperCase()}</text></g>`
}
function kawaii({ dark, role, logo }: Scene) {
  const plum = '#532748'
  return `${motion('.bunny{animation:bob 3s ease-in-out infinite}.eyes{transform-origin:620px 151px;animation:blink 4s infinite}.heart{animation:bob 2s ease-in-out infinite alternate-reverse}', '@keyframes bob{50%{transform:translateY(-10px) rotate(1deg)}}@keyframes blink{0%,90%,96%,100%{transform:none}93%{transform:scaleY(.08)}}')}
 <rect width="800" height="290" rx="45" fill="${dark ? '#4b294f' : '#ffe0ed'}"/>
 <rect x="13" y="13" width="774" height="264" rx="36" stroke="#f591bb" stroke-width="3" stroke-dasharray="7 7" fill="none"/>
 <path fill="#fffafa" d="M65 220Q22 200 51 142Q23 77 94 77Q116 26 177 59Q230 16 284 59Q342 26 374 72Q464 67 448 139Q481 223 392 226L81 232Z"/>
 ${logo(86, 88, 316, plum)}
 <text x="243" y="201" text-anchor="middle" fill="${plum}" font-weight="bold" font-size="22">${role}</text>
 <ellipse cx="620" cy="243" rx="107" ry="13" fill="#e484b1" opacity=".54"/>
 <g class="bunny"><path fill="#fffaf4" stroke="${plum}" stroke-width="6" d="M548 106C463 7 584 5 594 86Q620 79 644 86C669 1 773 18 691 108C782 221 612 259 537 208Q490 164 548 106Z"/>
 <path d="M565 83l-15-28m121 27 16-28" stroke="#ffaccd" stroke-width="15" stroke-linecap="round"/>
 <g class="eyes" fill="${plum}">${[575, 665].map((x) => `<ellipse cx="${x}" cy="151" rx="11" ry="15"/><circle cx="${x - 3}" cy="146" r="4" fill="white"/>`).join('')}</g>
 <path d="M606 162q6 14 14 0q8 14 14 0" fill="none" stroke="${plum}" stroke-width="4" stroke-linecap="round"/>
 <g fill="#ff9bb5"><ellipse cx="554" cy="174" rx="16" ry="9"/><ellipse cx="686" cy="174" rx="16" ry="9"/></g></g>
 ${[
   [479, 68],
   [740, 98],
   [490, 212],
 ]
   .map(
     ([x, y]) =>
       `<g transform="translate(${x} ${y})"><path class="heart" d="M0 17C-47-10-12-29 0-12C12-29 47-10 0 17" fill="#ff679c" stroke="#fff" stroke-width="4"/></g>`,
   )
   .join('')}`
}
function desktop({ dark, role, logo, es }: Scene) {
  return `${motion('.cursor{animation:point 6s ease-in-out infinite}.loading{animation:load 3s steps(9) infinite}', '@keyframes point{0%,100%{transform:translate(638px,177px)}50%,70%{transform:translate(530px,68px)}}@keyframes load{from{transform:translateX(-70px)}to{transform:translateX(160px)}}')}
 ${gradient(dark ? '#0c254d' : '#126ee9', dark ? '#638ccc' : '#abedff')}<rect width="800" height="290" fill="url(#sky)"/>
 <path fill="#fff" opacity=".65" d="M525 98Q537 67 580 72Q606 22 667 59Q706 49 725 81L800 99Z"/>
 <path fill="#589022" d="M0 199Q323 280 800 134V290H0Z"/><path fill="#8bc738" d="M0 147Q285 91 800 258V290H0Z"/>
 <rect x="41" y="30" width="511" height="203" rx="9" opacity=".25"/><rect x="36" y="24" width="511" height="203" rx="9" fill="#0658df" stroke="#00339d" stroke-width="2"/>
 <path stroke="#74afff" stroke-width="3" d="M44 27H539"/>
 <path fill="#f3f0de" d="M40 60H543V223H40Z"/>
 <g font-family="Tahoma,Arial,sans-serif" font-size="20" fill="white">
 <text x="53" y="50" font-weight="bold">README.md</text><rect x="512" y="30" width="27" height="25" rx="4" stroke="white" fill="#e34923"/><path stroke="white" stroke-width="3" d="M519 36l13 13m0-13-13 13"/>
 ${logo(62, 86, 306, '#123373')}
 <text x="64" y="200" fill="#17254c">${role}</text>
 <rect x="382" y="117" width="144" height="25" fill="white" stroke="#656d81"/><clipPath id="progress"><rect x="386" y="120" width="136" height="19"/></clipPath><g clip-path="url(#progress)"><path class="loading" stroke="#58b52a" stroke-dasharray="12 3" stroke-width="17" d="M396 129h60"/></g>
 <path fill="#1958d8" d="M0 249H800V290H0Z"/><path fill="#348824" d="M0 249h116q16 17 0 41H0Z"/>
 <text x="20" y="277" font-size="24" font-weight="bold" font-style="italic">${es ? 'Inicio' : 'Start'}</text><text x="150" y="277">Kike García</text><text x="773" y="277" text-anchor="end">Madrid, ES</text></g>
 <g class="cursor" transform="translate(638 177)"><path d="M0 0v34l9-8 7 16 7-3-7-16h13Z" stroke="#111" stroke-width="2" fill="white"/></g>`
}
function minimal({ dark, role }: Scene) {
  const ink = dark ? '#fafafa' : '#151515'
  return `${motion('.rule{animation:ink 1.6s cubic-bezier(.15,.7,.25,1) backwards;stroke-dasharray:800}.dot{animation:settle 1.6s cubic-bezier(.15,.7,.25,1) backwards}', '@keyframes ink{from{stroke-dashoffset:800}}@keyframes settle{from{transform:translateX(-741px)}}')}
 <g fill="${ink}"><text x="0" y="38" font-family="monospace" font-size="21">01 / MADRID, ES</text>
 <text x="792" y="38" text-anchor="end" font-size="24">${role}</text>
 <text x="4" y="199" font-size="138" letter-spacing="-8" font-family="Georgia,serif">Kike García</text>
 <path class="rule" d="M8 253H769" stroke="${ink}" stroke-width="2"/><circle class="dot" cx="771" cy="253" r="13" fill="#ff5430"/></g>`
}
function neon({ dark, role, logo }: Scene) {
  const cyan = '#73fffc'
  return `${motion('.rain path{animation:rain 1.3s linear infinite}.split{animation:glitch 5s steps(1) infinite}.beam{animation:sweep 5s ease-in-out infinite}', '@keyframes rain{to{stroke-dashoffset:-144}}@keyframes glitch{0%,91%,97%,100%{transform:none}92%,95%{transform:translate(8px,-2px)}94%{transform:translateX(-5px)}}@keyframes sweep{0%,100%{transform:translateY(-42px)}50%{transform:translateY(50px)}}')}
 ${gradient(dark ? '#090425' : '#241154', '#af1675')}<rect width="800" height="290" fill="url(#sky)"/>
 <defs><pattern id="grid" width="13" height="14" patternUnits="userSpaceOnUse"><path d="M0 3h7" stroke="${cyan}" opacity=".36" stroke-width="3"/></pattern></defs>
 <circle cx="644" cy="117" r="87" fill="#ff467b"/><path d="M551 118h184m-182 17h182m-182 19h182m-182 21h182" stroke="#741363" stroke-width="7"/>
 ${repeat(18, (i) => {
   const h = 42 + ((i * 79) % 109)
   return `<g transform="translate(${i * 46} ${290 - h})"><path d="M0 0H44V${h}H0Z" fill="#100d30"/><rect width="39" height="${h}" fill="url(#grid)"/><path d="M3 0V${h}" stroke="${i % 2 ? cyan : '#ff34b4'}" stroke-width="3"/></g>`
 })}
 <g class="rain" stroke="${cyan}" stroke-dasharray="14 130" opacity=".56">${repeat(40, (i) => `<path d="M${i * 23} -30l-90 360" style="animation-delay:-${(i * 43) % 1300}ms"/>`)}</g>
 <path fill="#060d23" d="M0 27H481L522 68V211L486 247H0Z" stroke="${cyan}" stroke-width="3"/>
 <g class="split">${logo(35, 65, 435, '#ff278f')}${logo(30, 61, 435, cyan)}</g>
 <path class="beam" d="M20 120H485" stroke="white" opacity=".55" stroke-width="2"/>
 <text x="33" y="218" fill="white" font-size="23" font-weight="bold" font-family="monospace">// ${role.toUpperCase()}</text>`
}
function garden({ dark, role, logo }: Scene) {
  const blue = dark ? '#adcfe5' : '#234a79',
    paper = dark ? '#102943' : '#fffaf0'
  const bloom = repeat(
    5,
    (i) =>
      `<ellipse transform="rotate(${i * 72})" cy="-10" rx="8" ry="12" fill="${dark ? '#ffbbb4' : '#e87977'}" stroke="${paper}"/>`,
  )
  return `${motion('.petals{animation:fall 8s ease-in-out infinite}.mist{animation:mist 12s ease-in-out infinite}', '@keyframes fall{0%{transform:translate(0,-40px);opacity:0}18%,77%{opacity:1}100%{transform:translate(-87px,154px) rotate(120deg);opacity:0}}.petals{transform-box:fill-box;transform-origin:center}@keyframes mist{50%{transform:translateX(-37px)}}')}
 <rect width="800" height="290" fill="${paper}"/>
 <g fill="none" stroke="${blue}"><rect x="7" y="7" width="786" height="276"/><rect x="13" y="13" width="774" height="264" stroke-width="2"/></g>
 <circle cx="598" cy="142" r="77" fill="#df6356" opacity=".68"/>
 <g fill="${blue}"><path class="mist" opacity=".22" d="M125 275Q273 185 373 216L483 143Q502 127 515 153L570 184L649 95L758 275Z"/>
 <path opacity=".46" d="M344 275L482 191L514 209L580 165L682 236L786 179V275Z"/>
 <path d="M528 275Q572 230 609 237T786 207V275Z"/>
 <path d="M786 26Q649 25 569 73L467 88L565 82Q661 52 704 58L619 119L655 109L729 57L786 52Z"/>
 <path d="M676 80l-37-42 14 31-52-12 60 22Z"/></g>
 ${[
   [503, 84],
   [553, 75],
   [613, 55],
   [653, 96],
   [684, 51],
   [722, 46],
   [749, 66],
   [628, 117],
 ]
   .map(
     ([x, y], i) =>
       `<g transform="translate(${x} ${y}) scale(${0.55 + (i % 3) * 0.25})">${bloom}<circle r="5" fill="#ffc863"/><ellipse class="petals" style="animation-delay:-${i}s" cx="20" cy="20" rx="5" ry="10" fill="#f69791"/></g>`,
   )
   .join('')}
 ${logo(53, 76, 351, blue)}
 <text x="57" y="205" font-family="Georgia,serif" font-size="25" font-style="italic" fill="${blue}">${role}</text>
 <rect x="417" y="124" width="37" height="41" rx="4" fill="#b13d32"/><text x="435" y="152" text-anchor="middle" fill="#fff" font-family="serif" font-size="23">K</text>`
}
function phone({ dark, role, logo }: Scene) {
  const ink = dark ? '#fff' : '#111637'
  const glass = dark ? '#10152c' : '#fff'
  return `${motion('.second{animation:tick 60s steps(60) infinite}.wave{transform-box:fill-box;transform-origin:center;animation:beat .85s ease-in-out infinite alternate}.veil{animation:tide 12s ease-in-out infinite}', '@keyframes tick{to{transform:rotate(360deg)}}@keyframes beat{from{transform:scaleY(.25)}to{transform:scaleY(1.15)}}@keyframes tide{50%{transform:translate(40px,-20px)}}')}
 <defs>
 <clipPath id="screen"><rect width="800" height="290" rx="45"/></clipPath>
 <linearGradient id="ocean" x2="1" y2="1"><stop stop-color="${dark ? '#111052' : '#1551af'}"/><stop offset=".54" stop-color="#685bff"/><stop offset="1" stop-color="#38dbff"/></linearGradient>
 <linearGradient id="sunset" x2=".8" y2=".5"><stop stop-color="#ffd79c"/><stop offset=".45" stop-color="#ff709b"/><stop offset=".93" stop-color="#9a39fe"/><stop offset="1" stop-color="#6128ca"/></linearGradient>
 <linearGradient id="ice" x2="1" y2=".3"><stop stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity=".2"/></linearGradient>
 </defs>
 <g clip-path="url(#screen)">
 <rect width="800" height="290" fill="url(#ocean)"/>
 <g class="veil">
 <path d="M-50 330V114Q125 -64 245 92T495 99T828 -33V37C620 51 606 235 391 330Z" fill="url(#sunset)"/>
 <path d="M-40 328C118 260 30 55 291 141S463 348 854 115V342Z" fill="url(#ocean)" stroke="url(#ice)" stroke-width="2"/>
 <path d="M93 343Q272 103 460 190T884 51V351Z" fill="url(#sunset)" opacity=".86"/>
 </g>
 <linearGradient id="shade" x2="0" y2="1"><stop stop-color="#0b104f" stop-opacity=".55"/><stop offset="1" stop-color="#0b104f" stop-opacity="0"/></linearGradient><path d="M0 0H800V75H0Z" fill="url(#shade)"/><g fill="#fff"><text x="44" y="40" font-weight="bold" font-size="24">9:41</text>
 ${repeat(4, (i) => `<rect x="${663 + i * 7}" y="${34 - i * 4}" width="5" height="${6 + i * 4}" rx="2"/>`)}
 <path d="M698 27q12-11 24 0m-20 5q8-7 16 0m-12 5q4-4 8 0" fill="none" stroke="white" stroke-width="3.5"/>
 <rect x="732" y="23" width="31" height="16" rx="5" fill="none" stroke="white" stroke-width="2"/><rect x="735" y="26" width="24" height="10" rx="2"/><rect x="765" y="28" width="3" height="6" rx="1"/></g>
 <rect x="309" y="12" width="182" height="41" rx="21" fill="#060610"/>
 <path d="M329 30l7-7 7 7-7 7Z" fill="#fb80ce"/><text x="352" y="39" fill="white" font-size="17" font-weight="bold">Kike</text>
 ${repeat(9, (i) => {
   const h = [6, 12, 22, 17, 8, 19, 14, 9, 5][i]
   return `<rect class="wave" style="animation-delay:-${i * 0.31}s" x="${429 + i * 5}" y="${32 - h / 2}" width="3" height="${h}" fill="#ff91cf" rx="2"/>`
 })}
 <g fill="${glass}" fill-opacity="${dark ? 0.79 : 0.78}" stroke="url(#ice)" stroke-width="2">
 <rect x="30" y="68" width="523" height="199" rx="37"/>
 <rect x="570" y="68" width="200" height="199" rx="37"/></g>
 ${logo(65, 92, 410, ink)}
 <text x="70" y="239" font-size="26" font-weight="bold" fill="${ink}">${role}</text>
 <g transform="translate(670 153)">
 <circle r="71" fill="${dark ? '#0c0d19' : '#fff'}"/>
 ${repeat(60, (i) => `<path transform="rotate(${i * 6})" d="M0 -65v${i % 5 ? 4 : 9}" stroke="${ink}" stroke-opacity="${i % 5 ? 0.4 : 1}" stroke-width="${i % 5 ? 1 : 3}"/>`)}
 <path d="M-34-13L0 0L-45 21" stroke="${ink}" stroke-width="6" fill="none" stroke-linecap="round"/>
 <path class="second" d="M0 13V-61" stroke="#ff6339" stroke-width="2"/><circle r="5" fill="#ff6339"/></g>
 <text x="670" y="251" font-size="20" font-weight="bold" text-anchor="middle" fill="${ink}">Madrid</text></g>`
}

function assistant({ dark, es, role, logo }: Scene) {
  const ink = dark ? '#f7f6ff' : '#211941'
  return `${motion('.orbit{animation:think 16s linear infinite}.question{animation:ask .55s ease-out backwards}.reply{animation:reply .8s 1.25s cubic-bezier(.16,1,.3,1) backwards}.typing{animation:typing 1.25s both}.typing circle{animation:bounce .5s ease-in-out alternate infinite}', '@keyframes think{to{transform:rotate(360deg)}}@keyframes ask{from{transform:translateY(12px);opacity:0}}@keyframes typing{0%,100%{opacity:0}30%,90%{opacity:1}}@keyframes bounce{to{transform:translateY(-8px)}}@keyframes reply{from{opacity:0;transform:translateX(-20px)}}')}
 <defs><linearGradient id="mist" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${dark ? '#17152a' : '#f1f0ff'}"/><stop offset="1" stop-color="${dark ? '#271940' : '#fff2fd'}"/></linearGradient>
 <linearGradient id="ribbon" x2=".7" y2=".8"><stop stop-color="#31d6fe"/><stop offset=".46" stop-color="#7461ff"/><stop offset="1" stop-color="#fa56c1"/></linearGradient>
 <radialGradient id="core"><stop stop-color="#fff"/><stop offset=".65" stop-color="#cfceff"/><stop offset="1" stop-color="#9a7dfb" stop-opacity="0"/></radialGradient></defs>
 <rect width="800" height="290" rx="34" fill="url(#mist)"/>
 <g transform="translate(145 146)"><circle r="135" fill="url(#core)" opacity=".66"/>
 <g class="orbit" fill="none" stroke="url(#ribbon)">
 ${repeat(34, (i) => `<ellipse rx="${87 + Math.sin(i * 0.37) * 25}" ry="${53 + 12 * Math.cos(i * 0.37)}" transform="rotate(${(i * 180) / 34})" stroke-width="2.1" opacity=".8"/>`)}
 <circle cx="92" cy="-67" r="7" stroke="none" fill="#9973ff"/><circle cx="-85" cy="82" r="5" stroke="none" fill="#ff71bd"/></g>
 <path d="M0-36Q4-5 36 0Q5 4 0 36Q-5 4-36 0Q-5-5 0-36Z" fill="#6149ec"/></g>
 <g class="question"><rect x="390" y="23" width="380" height="62" rx="31" fill="#6145d8"/>
 <text x="580" y="63" text-anchor="middle" fill="white" font-size="26" font-weight="bold">${es ? '¿Quién es Kike García?' : 'Who is Kike García?'}</text></g>
 <g opacity="0" class="typing" fill="#9985ff">${repeat(3, (i) => `<circle cx="${307 + i * 24}" cy="169" r="7" style="animation-delay:-${i * 0.18}s"/>`)}</g>
 <g class="reply">${logo(300, 112, 377, ink)}
 <text x="301" y="251" fill="${ink}" font-size="24">${role} · Madrid</text></g>`
}

function appIcon(index: number, label: string, dark: boolean) {
  const icons = [
    '<circle cy="-12" r="16"/><path d="M-31 28a31 25 0 0 1 62 0Z"/>',
    '<path d="M-21-19V9Q-21 20-9 20H18V-14M-21 9Q-21-3-7-3H5Q18-3 18-14" stroke="white" stroke-width="6" fill="none"/><circle cx="-21" cy="-22" r="8"/><circle cx="18" cy="-20" r="8"/><circle cx="18" cy="20" r="8"/>',
    '<path d="M-32-14L0-31 32-14 0 3Z"/><path d="M-31 0L0 16 31 0M-31 14L0 30 31 14" stroke="white" stroke-width="6" fill="none"/>',
    '<rect x="-33" y="-23" width="66" height="46" rx="7"/><path d="M-33-19L0 6 33-19" stroke="#218cf5" stroke-width="4" fill="none"/>',
  ]
  const [top, bottom] = [
    ['#fa8672', '#e62462'],
    ['#53596b', '#121523'],
    ['#bc88ff', '#6346ee'],
    ['#4cd5ff', '#0073ee'],
  ][index]
  return `${gradient(top, bottom)}<rect x="27" y="8" width="106" height="106" rx="26" fill="url(#sky)"/>
 <g transform="translate(80 61)" fill="white">${icons[index]}</g>
 <text x="80" y="146" font-size="25" font-weight="bold" fill="${dark ? 'white' : '#182038'}" text-anchor="middle">${label}</text>`
}

export const scenes: Record<string, (scene: Scene) => string> = {
  'pixel-art': pixels,
  kawaii,
  'windows-xp': desktop,
  minimalist: minimal,
  cyberpunk: neon,
  chinoiserie: garden,
  ios: phone,
  'ai-chat': assistant,
}

export function sceneLink(design: string, label: string, dark: boolean, index: number) {
  const ink = dark ? '#fff' : '#201734'
  const text = (x: number, y: number, color: string, size = 32, font = 'Arial,sans-serif') =>
    `<text x="${x}" y="${y}" fill="${color}" font-family="${font}" font-size="${size}" font-weight="bold">${label}</text>`
  switch (design) {
    case 'ios':
      return appIcon(index, label, dark)
    case 'ai-chat':
      return `<rect x="2" y="2" width="236" height="60" rx="30" fill="${dark ? '#292240' : '#f4f1ff'}" stroke="${dark ? '#66598c' : '#d5cafc'}" stroke-width="2"/>${text(23, 42, dark ? '#e1dbff' : '#5039ab', 29)}<path d="M195 42l20-20m-20 0h20v20" fill="none" stroke="${dark ? '#bfaeff' : '#6649df'}" stroke-width="4"/>`

    case 'pixel-art':
      return `<path fill="#34204c" d="M0 0h240v64H0Z"/><path fill="#65e197" d="M0 60H240V64H0Z"/><path class="pulse" fill="#ffce39" d="M14 15h8v6h8v6h8v8h-8v6h-8v6h-8Z"/>${text(52, 42, '#fff5ce', 31, 'monospace')}`
    case 'kawaii':
      return `<rect x="2" y="2" width="236" height="60" rx="30" fill="#ffe0ed" stroke="#e17faa" stroke-width="3"/><path class="drift" fill="#cf427d" d="M31 45C-1 25 25 12 31 25C40 12 62 25 31 45Z"/>${text(56, 43, '#642949')}`
    case 'windows-xp':
      return `<rect x="2" y="2" width="236" height="60" rx="6" fill="#f3f0de" stroke="#2464cc" stroke-width="3"/><path fill="#ffbd37" stroke="#b37c0e" d="M13 16h20l5 8h19v23H13Z"/><path fill="#ffdd70" d="M13 29h47l-3 17H13Z"/>${text(69, 42, '#163177', 29, 'Tahoma,Arial,sans-serif')}`
    case 'minimalist':
      return `<text x="0" y="26" fill="${ink}" font-family="monospace" font-size="18">0${index + 1}</text>${text(36, 43, ink, 33)}<path d="M0 60H240" stroke="${ink}"/>`
    case 'cyberpunk':
      return `<path d="M2 2H238V42L218 62H2Z" fill="#0b1029" stroke="#0acace" stroke-width="3"/><path class="pulse" d="M18 18v28m9-28v28" stroke="#ff39a2" stroke-width="5"/>${text(45, 42, '#73fffc', 31, 'monospace')}`
    case 'chinoiserie':
      return `<path d="M1 31L23 9L45 31L23 53Z" fill="#cc5349"/><circle cx="23" cy="31" r="7" fill="#fffaf0"/>${text(58, 43, dark ? '#adcfe5' : '#234a79', 34, 'Georgia,serif')}<path d="M1 60H238M1 63H238" stroke="${dark ? '#adcfe5' : '#234a79'}"/>`
    default:
      throw Error('Unknown scene')
  }
}

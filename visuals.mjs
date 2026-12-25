// Original profile artwork. Run with Node.js and a GitHub contribution calendar.
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const [, , input, output] = process.argv
const weeks = JSON.parse(readFileSync(input, 'utf8')).weeks
mkdirSync(output, { recursive: true })

const mint = '#60EAD4', purple = '#BEA2FF', sky = '#7BC6FF'
const text = (x, y, size, value, fill = '#F4FAFF', weight = 500, extra = '') =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" font-weight="${weight}" ${extra}>${value}</text>`
const center = 'text-anchor="middle"'
const panel = (w, h, color) => `
  <defs>
    <linearGradient id="bg" x2="1" y2=".7">
      <stop stop-color="#101F37"/><stop offset="1" stop-color="#0B1629"/>
    </linearGradient>
    <radialGradient id="halo"><stop stop-color="${color}" stop-opacity=".19"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>
  </defs>
  <rect x="1" y="1" width="${w-2}" height="${h-2}" rx="20" fill="url(#bg)" stroke="#293E59" stroke-width="2"/>`
function save(name, w, h, label, body) {
  writeFileSync(join(output, name+'.svg'), `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family="Inter, Segoe UI, Arial, sans-serif" role="img">
  <title>${label}</title>${body}
</svg>
`)
}

// Every card has its own icon and a plain-language explanation.
const projects = [
  ['mentor', mint, 'DEVELOPER TOOLS', 'AI Coding Mentor',
    'Debug code with guided hints, then try', 'a practice task at your own level.',
    ['TypeScript','Next.js','Gemini'], 'M19 17 8 28l11 11m18-22 11 11-11 11M32 10 24 46'],
  ['contracts', purple, 'DOCUMENT AI', 'Contract Risk Analyzer',
    'Flag clauses for review and find similar', 'wording across contracts.',
    ['Python','FAISS','Gemini'], 'M29 48H9V6h24l10 10v9M32 6v12h11M16 24h13M16 31h7M44 36a8 8 0 1 1-16 0 8 8 0 1 1 16 0m-2 6 8 8'],
  ['forecast', sky, 'PREDICTIVE ANALYTICS', 'Forecaster AI',
    'Change ad budgets across three channels', 'and see how predicted sales respond.',
    ['JavaScript','Regression'], 'M7 7v41h43M14 36l10-12 8 5 15-17M36 12h11v11'],
  ['study', mint, 'NATURAL LANGUAGE PROCESSING', 'Smart Study Hub',
    'Explore keywords and compare three ways', 'to summarize a PDF or text file.',
    ['Python','NLTK','scikit-learn'], 'M28 15Q18 8 5 11v31q13-3 23 4 10-7 23-4V11Q38 8 28 15v31M12 21l9 2M12 29l9 2m14-8 9-2m-9 10 9-2'],
  ['resume', purple, 'SEMANTIC SEARCH', 'Résumé Screening',
    'Compare skills with a job description', 'and inspect the score for each match.',
    ['spaCy','Embeddings','Streamlit'], 'M32 17a8 8 0 1 1-16 0 8 8 0 1 1 16 0M6 45q1-14 18-14l6 1M32 39l6 6 13-16'],
  ['medi', sky, 'HEALTH EDUCATION', 'MediInsight AI',
    'Explore lab values and reference ranges', 'in plain language for educational use.',
    ['Next.js','JavaScript'], 'M5 29h12l6-16 9 31 6-15h13M28 6h17m-8-5v11']
]
projects.forEach(([id, color, area, name, line1, line2, tools, icon], i) => {
  let x = 27
  const tags = tools.map(tool => {
    const width = 26 + tool.length * 8.8
    const tag = `<rect x="${x}" y="166" width="${width}" height="29" rx="8" fill="${color}" opacity=".095"/>
    ${text(x + width/2, 186, 15, tool, color, 600, center)}`
    x += width+8
    return tag
  }).join('\n')
  save(id, 512, 256, name, `
  ${panel(512,256,color)}
  <circle cx="443" cy="57" r="127" fill="url(#halo)"/>
  <path d="M27 2h60" stroke="${color}" stroke-width="4" stroke-linecap="round"/>
  ${text(28,37,14,area,color,700,'letter-spacing="1.6"')}
  ${text(26,81,31,name,'#F5FAFF',700,'letter-spacing="-.65"')}
  <path transform="translate(420 22)" d="${icon}" stroke="${color}" stroke-linejoin="round" stroke-linecap="round" stroke-width="3.5" fill="none"/>
  ${text(28,116,20,line1,'#C0D2E8')}
  ${text(28,143,20,line2,'#C0D2E8')}
  ${tags}
  <path d="M27 210H485" stroke="#293E59"/>
  ${text(28,238,16,'View source',color,650)}
  <path d="M136 237l10-10h-9m9 0v9" stroke="${color}" stroke-width="2" fill="none"/>
  ${text(462,238,16,'0'+(i+1),'#94ABC6',600)}
  `)
})

function button(id, label, color, icon, width) {
  save(id, width, 52, label, `
  <rect x="1" y="1" width="${width-2}" height="50" rx="13" fill="#102138" stroke="${color}" stroke-width="1.7"/>
  <g transform="translate(16 14)" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${icon}"/></g>
  ${text(50,32,18,label,'#EDF8FF',650)}
  <path transform="translate(${width-30} 20)" d="M0 12 12 0H2m10 0v10" fill="none" stroke="${color}" stroke-width="2"/>`)
}
button('linkedin','LinkedIn',sky,'M4 9v12M4 4v.5M10 21V9m0 5c0-7 10-7 10 0v7',170)
button('huggingface','Hugging Face',purple,'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M8 9v1m8-1v1M8 14q4 5 8 0',218)
button('open-forecast','Open Forecaster AI',mint,'M5 3v18l15-9z',262)
button('open-medi','MediInsight sign-in',sky,'M6 10V8a6 6 0 0 1 12 0v2M4 10h16v12H4zm8 5v2',259)

const icons = [
  ['Python',sky,'M17 5q0-4 5-4h8q7 0 7 8v9q0 6-6 6H18q-6 0-6 7v5H9q-7 0-7-8v-7q0-9 7-9h15M31 43q0 4-5 4h-8q-7 0-7-8v-8q0-7 7-7h13q6 0 6-7v-5h2q7 0 7 8v7q0 9-7 9H24M23 6h.4M25 42h.4'],
  ['TypeScript',sky,'M3 3h42v42H3zM10 20h14m-7 0v18M38 22q-10-6-10 2c0 5 10 4 10 10q0 7-11 2'],
  ['React',mint,'M45 24a21 8 0 1 1-42 0 21 8 0 1 1 42 0M34.5 42.2a21 8 60 1 1-21-36.4 21 8 60 1 1 21 36.4M34.5 5.8a21 8 120 1 1-21 36.4 21 8 120 1 1 21-36.4M24 23v2'],
  ['Next.js','#E6EEF9','M45 24a21 21 0 1 1-42 0 21 21 0 1 1 42 0M16 33V15l20 26M32 15v12'],
  ['Streamlit','#FF9496','M2 15l15 10 7-15 7 15 15-10-7 22H9zM9 37l8-12 14 0 8 12'],
  ['Gemini',purple,'M24 2Q25 23 46 24 25 25 24 46 23 25 2 24 23 23 24 2Z'],
  ['scikit-learn','#FFCA85','M4 42V7m0 35h41M9 36 41 8M12 24h1m8-9h1m4 16h1m8-11h1'],
  ['Git','#FFA28A','M24 2 46 24 24 46 2 24zM15 11l18 18m-9-9v14M27 20a3 3 0 1 1-6 0 3 3 0 1 1 6 0M24 35h.5M34 30h.5']
]
save('tools',1040,132,'Languages and tools',panel(1040,132,mint)+icons.map(([name,c,d],i)=>`
  <path transform="translate(${41+i*130} 23)" d="${d}" stroke="${c}" fill="none" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round"/>
  ${text(65+i*130,104,18,name,'#D3E5FC',600,center)}`).join(''))

// Derive the metrics and route from the same rolling year on GitHub.
const days = weeks.flatMap(w => w.contributionDays)
if (days.length < 350 || days.some(d => !Number.isInteger(d.contributionCount))) {
  throw Error('Expected a complete year of contribution data')
}
const active = days.filter(d => d.contributionCount > 0)
let streak = 0, best = 0
for (const day of days) {
  streak = day.contributionCount ? streak + 1 : 0
  best = Math.max(best, streak)
}
if (!days.at(-1).contributionCount) {
  for (let i = days.length - 2; i >= 0 && days[i].contributionCount; --i) streak++
}
const stats = [
  ['Contributions', days.reduce((n,d)=>n+d.contributionCount,0)],
  ['Active days', active.length],
  ['Current streak', streak],
  ['Best streak', best]
]
const accent = [mint,sky,purple,mint]
const metrics = stats.map(([label, count],i) =>
  text(130+260*i,63,38,String(count)+(i>1?'d':''),accent[i],700,center) +
  text(130+260*i,95,19,label,'#C2D5EA',500,center)).join('')

const scale = Math.min(18.6,980/weeks.length)
const origin = (1040-scale*(weeks.length-1))/2
const x = c=>+(origin+scale*c).toFixed(1)
const y = r=>151+19*r
const max = Math.max(1,...active.map(d=>d.contributionCount))
const tiles = [], route = [], hits = new Map()
let row = 3
const step = (c,r) => {
  if (!hits.has(c+','+r)) hits.set(c+','+r,route.length)
  route.push([x(c),y(r)])
}
// Visit every active tile, starting at the newest week.
for (let c=weeks.length+2;c>=-3;c--) {
  step(c,row)
  const targets = weeks[c]?.contributionDays.filter(d=>d.contributionCount).map(d=>d.weekday) || []
  if (targets.length) {
    if (Math.abs(row-targets[0]) > Math.abs(row-targets.at(-1))) targets.reverse()
    for (const r of targets) {
      while (r!==row) { row+=Math.sign(r-row); step(c,row) }
    }
  } else if (c>0 && c%4===0) {
    row+=Math.sign(Math.round(3+2*Math.sin(c*.5))-row)
    step(c,row)
  }
}
const seconds=+(route.length*.16).toFixed(2)
const pct=i=>(100*i/(route.length-1)).toFixed(3)
const frames=route.map(([cx,cy],i)=>`${pct(i)}%{transform:translate(${cx}px,${cy}px)}`).join('\n')
const fades = []
weeks.forEach((week,c)=>week.contributionDays.forEach(d=>{
  const color = d.contributionCount
    ? ['#206A79','#248F98','#34BDB4',mint][Math.min(3,Math.floor(4*Math.sqrt(d.contributionCount/max)))]
    : '#203552'
  const index=hits.get(c+','+d.weekday)
  const name='eat'+index
  if(d.contributionCount) fades.push(`@keyframes ${name}{0%,${pct(index-.4)}%{opacity:1}${pct(index+.4)}%,95%{opacity:.15}100%{opacity:1}}`)
  tiles.push(`<rect x="${x(c)-7}" y="${y(d.weekday)-7}" width="14" height="14" fill="${color}" rx="3"${d.contributionCount?' style="animation-name:'+name+'"':''}/>`)
}))
const tail=Array.from({length:9},(_,i)=>`
  <g class="snake" style="--shift:${(-2+i*.16).toFixed(2)}s">
    <rect x="-8" y="-8" width="16" height="16" rx="5" fill="${i?'#AA8CFF':'#E0CFFF'}" opacity="${1-i*.085}"/>
    ${i?'':'<circle cx="-3" cy="-3" r="1.65" fill="#221D46"/><circle cx="-3" cy="3" r="1.65" fill="#221D46"/>'}
  </g>`).reverse().join('')
save('activity',1040,340,stats.map(v=>v.join(' ')).join(', '),`
  <style>
    @keyframes travel {
      ${frames}
    }
    ${fades.join('\n    ')}
    .grid rect,.snake { animation-duration:${seconds}s; animation-delay:-2s; animation-timing-function:linear; animation-iteration-count:infinite }
    .snake { animation-name:travel; animation-delay:var(--shift) }
    @media (prefers-reduced-motion:reduce) {
      .grid rect,.snake { animation-duration:${2*seconds}s; animation-delay:calc(var(--shift, -2s) * 2) }
    }
  </style>
  ${panel(1040,340,mint)}
  ${metrics}
  <path d="M30 120h980M260 35v60M520 35v60M780 35v60" stroke="#2C4056"/>
  <clipPath id="field"><rect x="15" y="126" width="1010" height="157"/></clipPath>
  <g class="grid">${tiles.join('\n  ')}</g>
  <g clip-path="url(#field)">${tail}</g>
  ${text(30,311,17,'LAST 12 MONTHS','#9AB8D1',650,'letter-spacing="1.6"')}
  ${text(1010,311,17,'Through '+days.at(-1).date,'#A4C3D8',500,'text-anchor="end"')}`)

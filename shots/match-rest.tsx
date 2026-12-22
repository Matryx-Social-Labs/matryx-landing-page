// The page the match screens are measured on: one phone moved by hand, and the site's own live view at two widths, under the site's own reset.
import '../node_modules/tailwindcss/preflight.css'
import { motionValue } from 'framer-motion'
import { createRoot } from 'react-dom/client'

import { LivePhone } from '../components/live-phone/LivePhone'
import LivePhoneView from '../components/site/live-phone-view'
import { screens } from '../components/site/screens'

const match = motionValue(0)
const still = motionValue(0)
Object.assign(window, { matchAt: (p: number) => match.set(p) })
const frame = (width: number) => ({ position: 'relative', width, height: (width * 874) / 402, overflow: 'hidden', flex: 'none' }) as const

createRoot(document.getElementById('root')!).render(
  <>
    <div data-phone="by-hand" style={frame(402)}>
      <LivePhone bare steps={['match']} progress={{ find: still, checkin: still, room: still, match }} screen={still} reduced={false} near={false} />
    </div>
    {[402, 280].map((width) => (
      <div key={width} data-phone={`roster-${width}`} style={frame(width)}>
        <LivePhoneView live={screens.roster.live} playing near={false} />
      </div>
    ))}
    {[402, 280].map((width) => (
      <div key={width} data-phone={`chat-${width}`} style={frame(width)}>
        <LivePhoneView live={screens.bothSaidYes.live} playing near={false} />
      </div>
    ))}
    {/* As it stands before its first play. */}
    <div data-phone="chat-held-402" style={frame(402)}>
      <LivePhoneView live={screens.bothSaidYes.live} playing={false} near={false} />
    </div>
  </>
)

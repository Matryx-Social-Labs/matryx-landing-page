// The page the room's resting frame is measured on: one phone moved by hand, and the site's own live view at two widths.
import { motionValue } from 'framer-motion'
import { createRoot } from 'react-dom/client'

import { LivePhone } from '../components/live-phone/LivePhone'
import LivePhoneView from '../components/site/live-phone-view'
import { screens } from '../components/site/screens'

const room = motionValue(0)
const still = motionValue(0)
Object.assign(window, { roomAt: (p: number) => room.set(p) })
const frame = (width: number) => ({ position: 'relative', width, height: (width * 874) / 402, overflow: 'hidden' }) as const

createRoot(document.getElementById('root')!).render(
  <>
    <div data-phone="by-hand" style={frame(402)}>
      <LivePhone bare steps={['room']} progress={{ find: still, checkin: still, room, match: still }} screen={still} reduced={false} near={false} />
    </div>
    <div data-phone="live-402" style={frame(402)}>
      <LivePhoneView live={screens.room.live} playing near={false} />
    </div>
    <div data-phone="live-280" style={frame(280)}>
      <LivePhoneView live={screens.room.live} playing near={false} />
    </div>
  </>
)

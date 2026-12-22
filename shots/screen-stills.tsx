// The page the phone stills are drawn from: the site's own live phone, each screen held at one moment.
import { motionValue } from 'framer-motion'
import { createRoot } from 'react-dom/client'

import { LivePhone, type StepId } from '../components/live-phone/LivePhone'
import '../components/live-phone/app-source/tokens.css'
import '../components/live-phone/live-phone.css'

const SCREENS: Record<string, [StepId, number]> = {
  pulse: ['find', 1],
  'check-in': ['checkin', 1],
  room: ['room', 1],
  roster: ['match', 0.2],
  waved: ['match', 0.52],
  // Just opened: the names are not swapped yet, and the strip that asks is folded away (index.html), as the app's chat has it.
  chat: ['match', 0.66],
  // To look at only: the layer denser, and the chat played to its end.
  'waved-97': ['match', 0.52],
  'waved-98': ['match', 0.52],
  'chat-played': ['match', 1],
}

createRoot(document.getElementById('root')!).render(
  <>
    {Object.entries(SCREENS).map(([name, [step, at]]) => (
      <div key={name} data-screen={name} style={{ width: 402, height: 874, overflow: 'hidden' }}>
        {/* near={false}: the map stays the still already in the repo, so no tile is asked for. */}
        <LivePhone bare steps={[step]} progress={{ find: motionValue(at), checkin: motionValue(at), room: motionValue(at), match: motionValue(at) }} screen={motionValue(0)} reduced={false} near={false} />
      </div>
    ))}
  </>
)

// The page the map still is drawn from: the site's own LiveMap, in its settled view.
import { motionValue } from 'framer-motion'
import { createRoot } from 'react-dom/client'

import LiveMap from '../components/live-phone/LiveMap'
import '../components/live-phone/app-source/tokens.css'
import '../components/live-phone/live-phone.css'

/** FindScreen's resting drawer: the camera sits between the top bar and this line. */
const DRAWER_TOP = 676

const noop = () => {}
const mount = () =>
  createRoot(document.getElementById('root')!).render(
    <LiveMap
      progress={motionValue(1)}
      drawerTop={motionValue(DRAWER_TOP)}
      reduced
      segment="events"
      selected={null}
      onSelect={noop}
      onReady={() => (document.documentElement.dataset.map = 'ready')}
      onFail={() => (document.documentElement.dataset.map = 'failed')}
    />
  )

// The chips measure themselves once, as the map mounts: their face has to be there first.
document.fonts.load('500 12px Satoshi').then((faces) => {
  if (faces.length) mount()
  else document.documentElement.dataset.map = 'no-font'
})

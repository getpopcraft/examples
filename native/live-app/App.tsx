// The app: a PopCraft file drawn by @popcraft/native. Everything the design is lives in popcraft/ (written by
// PopCraft on every export), so this file stays as it is while the design changes. When the file has a published
// site, the app opens with the design as it is published now: publish in PopCraft and the app shows the change the
// next time it opens, with no new build. It keeps the last copy it got, and the copy it was built with is always there
// to fall back on.

import './popcraft/polyfills'
import { useEffect, useMemo, useState } from 'react'
import { StatusBar } from 'expo-status-bar'
import { useFonts } from 'expo-font'
import * as SplashScreen from 'expo-splash-screen'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { PopcraftApp, PopcraftBoundary, forgetLiveSite, liveSite, persistedStore, savedKey, type PopcraftSite, type SyncStore } from '@popcraft/native'
import { assets } from './popcraft/assets'
import { fonts } from './popcraft/fonts'
import { app } from './popcraft/app'

// eslint-disable-next-line @typescript-eslint/no-require-imports
const built: PopcraftSite = require('./popcraft/site.json')

void SplashScreen.preventAutoHideAsync().catch(() => {})

export default function App() {
  const [loaded, failed] = useFonts(fonts)
  const [site, setSite] = useState<PopcraftSite | null>(app.live && app.origin ? null : built)
  const [storage, setStorage] = useState<SyncStore | null>(null)
  useEffect(() => { if (!site && app.origin) void liveSite(built, { origin: app.origin, store: AsyncStorage }).then(setSite) }, [])
  useEffect(() => { if (site) void persistedStore(AsyncStorage, [savedKey(site)]).then(setStorage) }, [site])
  const faces = useMemo(() => new Set(loaded ? Object.keys(fonts) : []), [loaded])
  const ready = (loaded || !!failed) && site !== null && storage !== null
  useEffect(() => { if (ready) void SplashScreen.hideAsync().catch(() => {}) }, [ready])
  if (!ready) return null
  const draw = (s: PopcraftSite) => <PopcraftApp site={s} assets={assets} fonts={faces} storage={storage} origin={app.origin} />
  return (
    <>
      <StatusBar style="auto" />
      {site === built ? draw(built) : (
        <PopcraftBoundary fallback={draw(built)} onError={() => { if (app.origin) void forgetLiveSite(app.origin, AsyncStorage) }}>
          {draw(site)}
        </PopcraftBoundary>
      )}
    </>
  )
}

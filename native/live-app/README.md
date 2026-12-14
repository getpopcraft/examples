# An app that keeps up with the published site

A phone app exported from PopCraft (**Export → React Native**), as it comes out of the export. The design (its screens,
what each tap does, its variables, forms and sign-in) is in `popcraft/`, and
[@popcraft/native](https://www.npmjs.com/package/@popcraft/native) draws it with React Native's own views: no WebView.
It is an ordinary Expo project and needs no Expo account or any other service to build and run.

```bash
npm install
npx expo run:ios   # or: npx expo run:android (needs Xcode or Android Studio)
npm test           # typechecks and bundles the app for iOS
```

- `App.tsx`: loads the design with `liveSite()` and draws it with `<PopcraftApp>`, inside a `PopcraftBoundary` that
  falls back to the copy the app was built with if a published design ever fails to draw.
- `popcraft/site.json`: the design as it was when it was exported, so the app opens with no network.
- `popcraft/app.ts`: the published site the app follows (`origin`). Sign-in and forms are answered there.
- `app.json`: the app's name, id and icon, from the file's app settings in PopCraft.

## Keep designing

When the app opens, it fetches `site.json` from its `origin` and shows the design as it is published now, so a change
published in PopCraft reaches the app the next time it opens, with no new build. It keeps the last copy it got (so it
opens offline), and uses the bundled copy until it has one. A new build is needed only when the app itself changes
(its name, id or icon, a font it did not have, or a newer PopCraft): export again, and PopCraft rewrites `popcraft/`
and `app.json` and leaves the rest as it is.

The site this example follows (`parla.popcraft.dev`) isn't hosted, so here the app always opens with its bundled copy.
Export your own file, publish its site, and your app follows it.

Docs: [exporting to React Native](https://popcraft.app/docs/exporting/react-native) ·
[building in the cloud with Expo](https://popcraft.app/docs/integrations/expo) (optional) ·
[@popcraft/native](https://www.npmjs.com/package/@popcraft/native)

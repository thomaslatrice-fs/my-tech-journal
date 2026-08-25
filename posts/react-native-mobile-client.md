---
title: "Building a Mobile Client with React Native"
date: "2026-08-23"
---

![Diagram showing a React web client and a React Native mobile client both calling the same Express API](/react-native-header.svg)

This week I extended my movie collection app with a React Native mobile client, built with Expo, that talks to the exact same API as the web version. No new backend, no new database — just a second front end pointed at the same endpoints. It turned out to be a great way to see how much of what I already know from React actually carries over, and where it doesn't.

## What carries over

The core mental model of React — components, state, props, effects — is identical. I reused the same axios calls (`getMovies`, `createMovie`, `updateMovie`, `deleteMovie`) with zero changes, just imported into a different project. Any logic that isn't about rendering — data fetching, form validation, navigating between screens after a save — worked the same way it did on the web.

## What doesn't carry over

The rendering layer is where things diverge completely. There's no HTML in React Native — `<div>` becomes `<View>`, `<p>`/`<span>` become `<Text>`, and `<button>` becomes `<TouchableOpacity>` or `<Pressable>`. CSS doesn't exist either; styling is done with `StyleSheet.create()`, which looks like CSS-in-JS but has its own quirks (no cascading, no classes, flexbox is the default layout instead of an opt-in).

Navigation was the other big difference. On the web, moving between pages is just React Router and URLs. On mobile there's no address bar, so I used React Navigation's stack navigator instead, which manages a native-feeling screen stack with back gestures and animated transitions built in.

## Small things that made a big difference

A few Expo-specific tools ended up mattering more than I expected:

- **Expo Go** let me test on my actual phone instantly by scanning a QR code, no App Store submission or cable required.
- **`useFocusEffect`** (from React Navigation) was the mobile equivalent of refetching data on page load — it reruns when a screen comes back into focus, which is exactly what I needed after returning from an "Add Movie" screen.
- **`RefreshControl`** gave me pull-to-refresh for free, which isn't really a pattern that exists on the web the same way.

## The takeaway

Building the same feature twice, once for the browser and once for a phone, made it much clearer which parts of a React skillset are actually transferable (component thinking, state management, working with an API) versus which parts are platform-specific (the rendering primitives themselves). Having a working REST API already in place made the whole thing far less intimidating than starting a mobile app from scratch would have been — the hard part was already done.

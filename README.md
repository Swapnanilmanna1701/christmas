# Our Treasure Hunt

A seven-chapter Christmas storybook built in TypeScript with React, Vite, Framer Motion and Howler. It is served as a static site.

## Run locally

Use Node.js 22.13 or newer.

```sh
npm ci
npm run dev
```

## Speak an answer

Tap **Speak** beside a clue, allow microphone access, and say your answer in English. You can edit the words or speak again before tapping **Check**. Voice input uses the browser’s speech recognition service on HTTPS or localhost. Some browsers send audio to their provider for transcription. Typed answers are available in every browser.

## Make it yours

Edit [src/story.ts](src/story.ts) for the nickname, signature, chapter text, three memories, accepted spellings, hints, letter and surprise. Five clues unlock the three keepsakes. The first four cover Gushkara, November 2, Shantiniketan and blue. The fifth combines the four memories into one code. The third tree light opens the Christmas greeting and gift. The winter date is a sample surprise. Put your own compressed images in `public/photos/` and update each memory’s `photo` and `alt` fields. The third image becomes the four-piece puzzle.

## Build and share

```sh
npm test
npm run build
npm run preview
```

Publish the contents of `dist/` to a static host. Use a private repository and an unguessable site address. The site includes a noindex directive. Anyone who can access a deployment can also read its images, letter and answers. Progress and the mute preference are saved in the current browser. The replay link at the end starts a fresh journey.

## Art and audio

Seven supplied winter images are stored in `public/photos/`. They appear as chapter backdrops, illustrations and keepsakes, alongside the original SVG characters and envelope. The Sound-generated music box was requested from James Lord Pierpont’s 1857 public-domain *The One Horse Open Sleigh* (Jingle Bells). The sleigh bells, snow crunch, ice crack and gift chime were generated separately. All assets are served locally. Audio starts on the opening gesture. After a refresh, tap to resume playback.

# christmas

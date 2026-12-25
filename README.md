# Expo and React Native + Intlayer template

An Expo app for iOS, Android and the web, ready to translate: 19 languages, and a live demo of each Intlayer feature with its code next to it.

[Live demo](https://react-native.intlayer.org) · [Setup guide](https://intlayer.org/doc/environment/react-native-and-expo) · [Intlayer on GitHub](https://github.com/aymericzip/intlayer)

## Get started

```sh
git clone https://github.com/aymericzip/intlayer-react-native-template.git my-app
cd my-app
npm install
npm start
```

Scan the QR code with your phone, or press `i` for iOS, `a` for Android and `w` for the web.

Metro does not watch the content files. While you edit them, run `npx intlayer watch` in a second terminal.

## Make it yours

| To                       | Do this                                                                                                                     |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------- |
| Change a text            | Edit [`src/components/showcase.content.ts`](./src/components/showcase.content.ts), or any other `*.content` file            |
| Add or remove a language | Edit `locales` in [`intlayer.config.ts`](./intlayer.config.ts), and the imports of [`src/polyfills.ts`](./src/polyfills.ts) |
| Translate missing texts  | `npx intlayer fill` ([AI provider setup](https://intlayer.org/doc/concept/cli/fill))                                        |
| Render Markdown and HTML | Map each tag to a React Native component in [`richText.tsx`](./src/components/markdown/richText.tsx)                        |
| Build the web app        | `npm run build`, with your domain in `EXPO_PUBLIC_SITE_URL` for the SEO tags and the sitemap                                |

The database, live content and analytics demos need an access key from [Intlayer Studio](https://studio.intlayer.org), set in `INTLAYER_CLIENT_ID` and `INTLAYER_CLIENT_SECRET`. Analytics runs on the web only.

## Why Intlayer

- Each component keeps its texts in a file beside it, and TypeScript flags a missing or misspelled key.
- Missing translations are filled by the AI provider you choose, with your own key.

[Read more about Intlayer](https://intlayer.org/doc/why)

## Going further

- [Step-by-step guide](https://intlayer.org/doc/environment/react-native-and-expo)
- [Everything a content file can do](https://intlayer.org/doc/concept/content)
- [Configuration options](https://intlayer.org/doc/concept/configuration)
- [Discord](https://discord.gg/7uxamYVeCk) for questions, [GitHub issues](https://github.com/aymericzip/intlayer/issues) for bugs

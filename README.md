# Expo and React Native + Intlayer template

An Expo app for iOS, Android and the web in English, French and Spanish, with a language switcher.

[Live demo](https://react-native.intlayer.org) · [Setup guide](https://intlayer.org/doc/environment/react-native-and-expo) · [Intlayer on GitHub](https://github.com/aymericzip/intlayer)

## Get started

```sh
git clone https://github.com/aymericzip/intlayer-react-native-template.git my-app
cd my-app
npm install
npm start
```

Scan the QR code with your phone, or press `i` for iOS, `a` for Android and `w` for the web.

## Make it yours

| To                       | Do this                                                                                      |
| ------------------------ | -------------------------------------------------------------------------------------------- |
| Change a text            | Edit [`src/app/index.content.ts`](./src/app/index.content.ts), or any other `*.content` file |
| Add or remove a language | Edit `locales` in [`intlayer.config.ts`](./intlayer.config.ts)                               |
| Translate missing texts  | `npx intlayer fill` ([AI provider setup](https://intlayer.org/doc/concept/cli/fill))         |

## Why Intlayer

- Each component keeps its texts in a file beside it, and TypeScript flags a missing or misspelled key.
- Missing translations are filled by the AI provider you choose, with your own key.

[Read more about Intlayer](https://intlayer.org/doc/why)

## Going further

- [Step-by-step guide](https://intlayer.org/doc/environment/react-native-and-expo)
- [Everything a content file can do](https://intlayer.org/doc/concept/content)
- [Configuration options](https://intlayer.org/doc/concept/configuration)
- [Discord](https://discord.gg/7uxamYVeCk) for questions, [GitHub issues](https://github.com/aymericzip/intlayer/issues) for bugs

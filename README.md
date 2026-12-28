# Clap to Find Phone website

Next.js site with four pages: home (features, help), `/about`, `/contact` and `/privacy-policy`. The app links to the last three.

```sh
npm install
npm run dev     # http://localhost:3000
npm run build
```

- The contact form (`app/actions/contact.ts`) sends messages to HubForm. It needs `HUB_KEY` in `.env.local`, and in Vercel under Settings > Environment Variables. Never commit the key.
- App name, email and policy date are in `lib/site.ts`.
- The privacy policy must say the same as the app's: `clap-phone-app/src/screens/PrivacyScreen.tsx`.

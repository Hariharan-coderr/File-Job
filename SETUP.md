# FindJob: real Google, Facebook, GitHub and email login

`skillora-firebase.html` is the full FindJob site with real sign-in built in.
Until you paste your Firebase settings, the login buttons stay in preview mode, so the file never breaks.

## 1. Create a Firebase project
1. Go to https://console.firebase.google.com and click **Add project**.
2. Name it (for example `skillora`). Google Analytics is optional.

## 2. Add the web app and paste the settings
1. Project overview > click the **</>** (Web) icon > register the app.
2. Copy the `firebaseConfig` values it shows.
3. Open `skillora-firebase.html`, find the block marked `1. PASTE YOUR FIREBASE CONFIG HERE` near the bottom, and replace the four `YOUR_...` values.

## 3. Turn on the sign-in methods (Build > Authentication > Sign-in method)
- **Google**: Enable, pick a support email, Save. Nothing else needed.
- **Email link**: Enable **Email/Password**, then switch on **Email link (passwordless sign-in)**.
- **GitHub**: Enable. Then at https://github.com/settings/developers create a new OAuth App.
  Set *Authorization callback URL* to the URL Firebase shows (looks like `https://YOUR_PROJECT_ID.firebaseapp.com/__/auth/handler`).
  Paste the Client ID and Client Secret back into Firebase.
- **Facebook**: Enable. At https://developers.facebook.com create an app, add **Facebook Login**,
  and put the same callback URL under *Valid OAuth Redirect URIs*. Paste the App ID and App Secret into Firebase.
  Facebook needs your Privacy page link (it is in the site footer) and the app switched to **Live** before the public can use it.

## 4. Allow your domain
Authentication > Settings > **Authorized domains** > add your domain (for example `skillora.com`). `localhost` is already allowed for testing.

## 5. Put the site online
Easiest: Firebase Hosting.
```
npm install -g firebase-tools
firebase login
firebase init hosting      # public directory: public, single-page app: No
# copy skillora-firebase.html to public/index.html
firebase deploy
```
Netlify or Vercel also work: drag the file in as `index.html`.
To use your own domain: Hosting > **Add custom domain**.

## 6. Test checklist
- Google, GitHub and Facebook buttons open a popup and return you to the profile page with your name, email and photo filled in.
- "Email me a sign-in link" sends an email. Open the link on the same device.
- Log out, then log in again.

## What does not carry over
- **AI buttons** (best-job pick, AI resume writer) run only inside claude.ai. On your own domain they hide automatically.
  To keep them you need a small server that calls the Claude API with a secret key. Never put that key in the page.
- **Job listings** are a snapshot (10 Dec 2026). A live feed needs a server or a jobs API.
- **Profiles and applications** still live in each visitor's browser. Login proves who they are, but data does not sync across devices until you add a database such as Firestore.
- Please have the Privacy and Terms text reviewed before launch.

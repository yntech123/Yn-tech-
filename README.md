# YN TECH – New Year 2027
## Firebase setup
1. console.firebase.google.com > Add project > add a Web app. Copy its config into js/firebase.js.
2. Authentication > Sign-in method > enable Anonymous.
3. Realtime Database > Create database. Paste database.rules.json into Rules and Publish.
4. Check that databaseURL is in your config.
## Run
VS Code: open this folder, install Live Server, click "Go Live".
Acode: open this folder and use its run/preview button on index.html.
Do not open the files directly (file://); the scripts will not load.
## Deploy
Push this folder to a GitHub repo. In Vercel: Add New > Project > import it, preset "Other", no build command, Deploy.
Then add your Vercel domain in Firebase > Authentication > Settings > Authorized domains.
## Test
Open the site in a normal and a private window, create a room, join by code, ready both, start.

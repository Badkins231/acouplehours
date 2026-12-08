// Little Hours setup: connects the app to the "Little Hours" Firebase project.
// These values are not secret. Access is controlled by the rules in firestore.rules.
// Set this back to null to run in DEMO MODE (everything stays on one device).
window.HOURTRACK_FIREBASE = {
  apiKey: "AIzaSyAk9k51JcIZy9OMMACDJXgk1_-wRL2qaj0",
  authDomain: "little-hours-cbeaa.firebaseapp.com",
  projectId: "little-hours-cbeaa",
  storageBucket: "little-hours-cbeaa.firebasestorage.app",
  messagingSenderId: "482938497870",
  appId: "1:482938497870:web:8beeb96236b027219d4c1f"
};

// Notifications (see SETUP.md Part D). Paste the Cloudflare Worker address into url.
window.LITTLEHOURS_PUSH = {
  url: "https://little-hours-push.mckhayden.workers.dev/",
  vapidKey: "BIQJWqCVRNvgT6Qa4bw3vwu-DtW_Xr-RdC1HtaAZDbA1kA8udiK67ziamQsl_1w8AB6MHuoy8EShga5y8FMeMM4"
};

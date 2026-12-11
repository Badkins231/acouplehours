// Couple Hours setup: connects the app to its Firebase project (couple-hours).
// These values are not secret. Access is controlled by the rules in firestore.rules.
// Set this back to null to run in DEMO MODE (everything stays on one device).
window.HOURTRACK_FIREBASE = {
  apiKey: "AIzaSyAqdB_EdEMD82DSl3Sreejk8_eCepgdMOw",
  authDomain: "couple-hours.firebaseapp.com",
  projectId: "couple-hours",
  storageBucket: "couple-hours.firebasestorage.app",
  messagingSenderId: "927642895241",
  appId: "1:927642895241:web:81ff2b21fd0e67d1b5d758"
};

// Notifications (see SETUP.md Part D). Paste the Cloudflare Worker address into url.
window.COUPLEHOURS_PUSH = {
  url: "https://acouplehours-push.mckhayden.workers.dev/",
  vapidKey: "BIQJWqCVRNvgT6Qa4bw3vwu-DtW_Xr-RdC1HtaAZDbA1kA8udiK67ziamQsl_1w8AB6MHuoy8EShga5y8FMeMM4"
};

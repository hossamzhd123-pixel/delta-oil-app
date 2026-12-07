// Deploy-time config. Values come from the Firebase console
// (project delta-oil-courier-login -> Project settings -> Your web app) and the
// STAGING courier Apps Script web app URL (PwaGateway: proxy + custom-token endpoint).
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyCouWcmmkMDiDnQyWKksj08m8DL4nl9BUE",
  authDomain: "delta-oil-courier-login.firebaseapp.com",
  projectId: "delta-oil-courier-login",
  appId: "1:751702780268:web:69390168f55dc00c5b2b49"
};
// STAGING first; FINAL gets its own value only after staging tests pass.
window.GAS_ENDPOINT = "https://script.google.com/macros/s/AKfycbzZ4zvyf-3afWjtZSLZM-dGD42xaiEtyOhq1c3-oE4leBa7Oiz3-lFuZQEM6I1RIZ8/exec";

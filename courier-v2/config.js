// Deploy-time config. FILL_AT_DEPLOY: values come from the Firebase console
// (project delta-oil-courier-login -> Project settings -> Your web app) and the
// STAGING courier Apps Script web app URL (PwaGateway: proxy + custom-token endpoint).
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyCouWcmmkMDiDnQyWKksj08m8DL4nl9BUE",
  authDomain: "delta-oil-courier-login.firebaseapp.com",
  projectId: "delta-oil-courier-login",
  appId: "1:751702780268:web:69390168f55dc00c5b2b49"
};
// STAGING first; FINAL gets its own value only after staging tests pass.
window.GAS_ENDPOINT = "FILL_AT_DEPLOY_STAGING_APPS_SCRIPT_EXEC_URL";

// ONE place to control the download button on every page.
// 1) While the app is NOT on Google Play yet: leave PLAY_LIVE = false.
//    - If you uploaded an APK as a GitHub Release, paste its link in APK_URL and the button says "Download APK".
//    - If APK_URL is empty, the button says "Coming soon".
// 2) After Google Play approves the app: set PLAY_LIVE = true. Every page switches to "Get it on Google Play".
const CLEO = {
  PLAY_LIVE: false,
  PLAY_URL: "https://play.google.com/store/apps/details?id=app.cleopatra",
  APK_URL: "", // e.g. "https://github.com/montezsa70/cleopatra-web/releases/latest/download/cleopatra.apk"
};

// Returns an <a class="btn primary"> element for the current state.
function cleoDownloadButton(extraClass) {
  const a = document.createElement("a");
  a.className = "btn primary " + (extraClass || "");
  if (CLEO.PLAY_LIVE) {
    a.href = CLEO.PLAY_URL;
    a.textContent = "Get it on Google Play";
  } else if (CLEO.APK_URL) {
    a.href = CLEO.APK_URL;
    a.textContent = "Download for Android (APK)";
  } else {
    a.href = "#";
    a.textContent = "Coming soon to Google Play";
    a.style.opacity = ".6";
    a.style.pointerEvents = "none";
  }
  return a;
}

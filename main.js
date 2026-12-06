// Store buttons that match the visitor's device, plus a QR code on desktop.
(function () {
  var cc = window.CC || {};
  var ua = navigator.userAgent || "";
  var ios =
    /iPhone|iPad|iPod/.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var android = /Android/i.test(ua);
  var phone = ios || android;
  var appStoreLive = !!cc.appStoreUrl;

  function appStoreBadge() {
    var el = document.createElement(appStoreLive ? "a" : "span");
    el.className = "badge badge-apple" + (appStoreLive ? "" : " soon");
    if (appStoreLive) {
      el.href = cc.appStoreUrl;
      el.rel = "noopener";
    } else {
      el.setAttribute("aria-disabled", "true");
    }
    el.innerHTML =
      '<img src="/assets/badge-appstore.svg" width="120" height="40" alt="Download on the App Store">' +
      (appStoreLive ? "" : '<span class="soon-pill">Coming soon</span>');
    return el;
  }

  function playBadge() {
    var a = document.createElement("a");
    a.className = "badge badge-play";
    a.href = cc.playUrl;
    a.rel = "noopener";
    a.innerHTML =
      '<img src="/assets/badge-play.png" width="564" height="168" alt="Get it on Google Play">';
    return a;
  }

  document.querySelectorAll("[data-stores]").forEach(function (box) {
    var apple = appStoreBadge();
    var play = playBadge();
    if (ios) {
      box.append(apple, play);
      apple.classList.add("primary");
      play.classList.add("secondary");
    } else if (android) {
      box.append(play, apple);
      play.classList.add("primary");
      apple.classList.add("secondary");
    } else {
      box.append(apple, play);
    }
  });

  // "Coming soon" notes disappear once the App Store link is set.
  if (appStoreLive) {
    document.querySelectorAll("[data-ios-soon]").forEach(function (el) {
      el.remove();
    });
  }

  // Desktop: a QR code that opens /get, which sends each phone to its store.
  if (!phone) {
    var fig = document.querySelector("[data-qr]");
    var box = document.querySelector("[data-qr-box]");
    var draw = function () {
      if (!window.QRCode || !fig) return;
      new window.QRCode(box, {
        text: location.origin + "/get",
        width: 168,
        height: 168,
        colorDark: "#2a1048",
        colorLight: "#ffffff",
        correctLevel: window.QRCode.CorrectLevel.M,
      });
      fig.hidden = false;
    };
    if (window.QRCode) draw();
    else window.addEventListener("load", draw);
  }

  // Footer links
  var privacy = document.querySelector("[data-privacy]");
  if (privacy && cc.privacyUrl) privacy.href = cc.privacyUrl;
  var support = document.querySelector("[data-support]");
  if (support && cc.supportEmail) support.href = "mailto:" + cc.supportEmail;
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();
})();

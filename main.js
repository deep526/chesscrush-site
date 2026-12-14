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

  // Hero only: a tapping hand on the visitor's own store badge, so it is
  // obvious that the badge is the thing to tap.
  if (phone) {
    var heroBox = document.querySelector(".hero [data-stores]");
    var target = heroBox && heroBox.querySelector("a.badge.primary");
    if (target) {
      target.classList.add("tap-hint");
      var hint = document.createElement("span");
      hint.className = "tap-anim";
      hint.setAttribute("aria-hidden", "true");
      hint.innerHTML =
        '<span class="tap-ring"></span>' +
        '<svg class="tap-hand" viewBox="0 0 24 24" width="52" height="52">' +
        '<path d="M18.84 15.87l-4.54-2.26c-.17-.07-.35-.11-.54-.11H13v-6c0-.83-.67-1.5-1.5-1.5S10 6.67 10 7.5v10.74l-3.43-.72c-.08-.01-.15-.03-.24-.03-.31 0-.59.13-.79.33l-.79.8 4.94 4.94c.27.27.65.44 1.06.44h6.79c.75 0 1.33-.55 1.44-1.28l.75-5.27c.01-.07.02-.14.02-.2 0-.62-.38-1.16-.91-1.38z"/>' +
        "</svg>";
      target.appendChild(hint);
    }
  }

  // Top-right button: straight to this phone's store; computers still
  // scroll down to the QR code and both badges.
  var navCta = document.querySelector(".nav-cta");
  if (navCta) {
    if (android && cc.playUrl) navCta.href = cc.playUrl;
    else if (ios && appStoreLive) navCta.href = cc.appStoreUrl;
    if (navCta.getAttribute("href") !== "#download") navCta.rel = "noopener";
  }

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

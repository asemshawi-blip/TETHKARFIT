// إشعارات OneSignal لموقع fit by tethkar
// لا يربط هذا الملف الاشتراك بأي بيانات متدربة؛ الاشتراك خاص بالجهاز فقط.
(function () {
  "use strict";

  var APP_ID = "2e8e80ca-4216-4a8b-97ca-e6d48ea3eacb";
  var SAFARI_WEB_ID = "web.onesignal.auto.06522562-c4bd-4797-b0b8-e15944eb45af";

  var basePath = window.location.pathname.replace(/[^/]*$/, "");
  if (!basePath) basePath = "/";
  var serviceWorkerPath = basePath.replace(/^\//, "") + "OneSignalSDKWorker.js";

  var isIOS =
    /iphone|ipad|ipod/i.test(window.navigator.userAgent) ||
    (window.navigator.platform === "MacIntel" && window.navigator.maxTouchPoints > 1);
  var isStandalone =
    (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
    window.navigator.standalone === true;

  var oneSignal = null;
  var readyPromise = null;

  function buildUI() {
    if (document.getElementById("tethkar-notify")) return null;

    var wrap = document.createElement("div");
    wrap.id = "tethkar-notify";
    wrap.setAttribute("dir", "rtl");
    wrap.setAttribute("lang", "ar");
    wrap.style.cssText =
      "position:fixed;left:14px;bottom:14px;z-index:99999;display:flex;" +
      "flex-direction:column;align-items:flex-start;gap:10px;" +
      "font-family:inherit;max-width:min(92vw,370px)";

    var panel = document.createElement("div");
    panel.id = "tethkar-notify-panel";
    panel.hidden = true;
    panel.style.cssText =
      "background:#17171f;color:#fff;border:1px solid rgba(255,255,255,.16);" +
      "border-radius:18px;padding:16px;box-shadow:0 18px 45px rgba(0,0,0,.45);" +
      "line-height:1.75;font-size:14px;width:min(92vw,370px);box-sizing:border-box";
    panel.innerHTML =
      '<div style="font-size:17px;font-weight:800;margin-bottom:4px">🔔 إشعارات tethkar</div>' +
      '<p id="tethkar-notify-status" aria-live="polite" style="margin:0 0 12px;color:#e8e8ef"></p>' +
      '<button id="tethkar-notify-action" type="button" style="width:100%;border:0;cursor:pointer;' +
      'border-radius:12px;padding:12px 14px;font:inherit;font-weight:800;color:#fff;' +
      'background:linear-gradient(135deg,#ff4e8a,#ff9a3d)">فعّلي الإشعارات</button>' +
      '<div style="font-weight:800;margin:14px 0 4px">📱 على الآيفون:</div>' +
      '<ol style="margin:0;padding-inline-start:22px;color:#e8e8ef">' +
      "<li>افتحي الموقع في متصفح <b>Safari</b>.</li>" +
      "<li>اضغطي زر المشاركة <b>⬆️</b> أسفل الشاشة.</li>" +
      "<li>اختاري <b>«إضافة إلى الشاشة الرئيسية»</b> ثم <b>«إضافة»</b>.</li>" +
      "<li>افتحي الموقع من <b>الأيقونة الجديدة في الشاشة الرئيسية</b>، مو من Safari.</li>" +
      "<li>اضغطي <b>«فعّلي الإشعارات»</b> ووافقي على <b>«سماح»</b>.</li>" +
      "</ol>" +
      '<p style="margin:10px 0 0;color:#b9b9c6;font-size:12.5px">' +
      "تحتاج إشعارات الآيفون نظام iOS 16.4 أو أحدث. " +
      "على أندرويد والكمبيوتر: اضغطي «فعّلي الإشعارات» ووافقي على السماح.</p>";

    var toggle = document.createElement("button");
    toggle.id = "tethkar-notify-toggle";
    toggle.type = "button";
    toggle.textContent = "🔔 فعّلي الإشعارات";
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-controls", "tethkar-notify-panel");
    toggle.style.cssText =
      "border:0;cursor:pointer;border-radius:999px;padding:11px 18px;" +
      "font:inherit;font-weight:800;color:#fff;" +
      "background:linear-gradient(135deg,#ff4e8a,#ff9a3d);" +
      "box-shadow:0 10px 28px rgba(0,0,0,.4)";

    wrap.appendChild(panel);
    wrap.appendChild(toggle);
    document.body.appendChild(wrap);

    return {
      wrap: wrap,
      panel: panel,
      toggle: toggle,
      action: panel.querySelector("#tethkar-notify-action"),
      status: panel.querySelector("#tethkar-notify-status")
    };
  }

  function start() {
    var ui = buildUI();
    if (!ui) return;

    function setStatus(text) {
      ui.status.textContent = text;
    }

    function setPanel(open) {
      ui.panel.hidden = !open;
      ui.toggle.setAttribute("aria-expanded", open ? "true" : "false");
    }

    function markActive() {
      ui.toggle.textContent = "✅ الإشعارات مفعّلة";
      ui.action.textContent = "✅ الإشعارات مفعّلة على هذا الجهاز";
      ui.action.disabled = true;
      ui.action.style.opacity = "0.75";
      ui.action.style.cursor = "default";
      setStatus("تمام! الإشعارات مفعّلة على هذا الجهاز.");
    }

    function refreshState() {
      if (!oneSignal) return;
      try {
        if (oneSignal.User.PushSubscription.optedIn) {
          markActive();
        } else if (window.Notification && Notification.permission === "denied") {
          setStatus(
            "الإشعارات محظورة من إعدادات المتصفح. فعّلي السماح لهذا الموقع من إعدادات المتصفح أو الجهاز، ثم ارجعي واضغطي الزر."
          );
        }
      } catch (e) {
        /* تجاهل أخطاء قراءة الحالة فقط */
      }
    }

    ui.toggle.addEventListener("click", function () {
      setPanel(ui.panel.hidden);
    });

    if (isIOS && !isStandalone) {
      setStatus(
        "أنتِ على آيفون: أضيفي الموقع أولًا إلى الشاشة الرئيسية، ثم افتحيه من الأيقونة الجديدة وفعّلي الإشعارات من هناك. اتبعي الخطوات تحت."
      );
      try {
        if (!window.localStorage.getItem("tethkarNotifyHintSeen")) {
          setPanel(true);
          window.localStorage.setItem("tethkarNotifyHintSeen", "1");
        }
      } catch (e) {
        setPanel(true);
      }
    } else if (!("serviceWorker" in navigator) || !("PushManager" in window)) {
      setStatus("هذا المتصفح لا يدعم إشعارات الويب. جرّبي متصفحًا حديثًا مثل Safari أو Chrome.");
      ui.action.disabled = true;
      ui.action.style.opacity = "0.6";
    } else {
      setStatus("فعّلي الإشعارات عشان توصلك تنبيهات tethkar على هذا الجهاز.");
    }

    ui.action.addEventListener("click", function () {
      if (isIOS && !isStandalone) {
        setPanel(true);
        setStatus(
          "على الآيفون لازم أولًا تضيفين الموقع إلى الشاشة الرئيسية، ثم تفتحينه من الأيقونة الجديدة، وبعدها تضغطين «فعّلي الإشعارات»."
        );
        return;
      }
      if (!readyPromise) {
        setStatus("خدمة الإشعارات غير متاحة حاليًا على هذا المتصفح.");
        return;
      }
      ui.action.disabled = true;
      setStatus("جارٍ التفعيل… وافقي على «سماح» إذا ظهرت لك رسالة المتصفح.");
      readyPromise
        .then(function () {
          return oneSignal.Notifications.requestPermission();
        })
        .then(function () {
          if (
            oneSignal.Notifications.permission &&
            !oneSignal.User.PushSubscription.optedIn
          ) {
            return oneSignal.User.PushSubscription.optIn();
          }
          return null;
        })
        .then(function () {
          if (oneSignal.User.PushSubscription.optedIn) {
            markActive();
          } else if (window.Notification && Notification.permission === "denied") {
            ui.action.disabled = false;
            setStatus(
              "ما تم التفعيل لأن الإشعارات محظورة. اسمحي بالإشعارات لهذا الموقع من إعدادات المتصفح أو الجهاز، ثم حاولي مرة ثانية."
            );
          } else {
            ui.action.disabled = false;
            setStatus("ما اكتمل التفعيل. اضغطي الزر مرة ثانية ووافقي على «سماح».");
          }
        })
        .catch(function () {
          ui.action.disabled = false;
          setStatus("صارت مشكلة أثناء التفعيل. تأكدي من الاتصال وحاولي مرة ثانية.");
        });
    });

    if ((isIOS && !isStandalone) || !("serviceWorker" in navigator)) return;

    window.OneSignalDeferred = window.OneSignalDeferred || [];
    readyPromise = new Promise(function (resolve, reject) {
      window.OneSignalDeferred.push(function (OneSignal) {
        oneSignal = OneSignal;
        OneSignal.init({
          appId: APP_ID,
          safari_web_id: SAFARI_WEB_ID,
          serviceWorkerPath: serviceWorkerPath,
          serviceWorkerParam: { scope: basePath },
          notifyButton: { enable: false },
          allowLocalhostAsSecureOrigin: true
        })
          .then(function () {
            try {
              OneSignal.Notifications.addEventListener("permissionChange", refreshState);
              OneSignal.User.PushSubscription.addEventListener("change", refreshState);
            } catch (e) {
              /* المتابعة بدون مستمعي تغيير الحالة */
            }
            refreshState();
            resolve(OneSignal);
          })
          .catch(reject);
      });
    });
    readyPromise.catch(function () {
      setStatus("تعذّر تحميل خدمة الإشعارات حاليًا. حدّثي الصفحة وحاولي مرة ثانية.");
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();

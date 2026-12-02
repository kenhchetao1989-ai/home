
/**
 * Shared Google Analytics 4 loader
 * URL:
 * https://kenhchetao1989-ai.github.io/home/analytics-commom.js
 *
 * Import vào các website:
 * <script src="https://kenhchetao1989-ai.github.io/home/analytics-commom.js"></script>
 */

(function () {
  "use strict";

  // Danh sách Measurement ID theo đường dẫn website
  var GA4_BY_PATH = {
    "/home/": "G-QM4P9KDFCJ",
    "/lichtuancuu/": "G-V7V486KR5B",
    "/count-down/": "G-CGKZ986SWM",
    "/licham-cd/": "G-GN09S7EJMJ",
    "/taphoa-luan/": "G-RTTE9MYEK2",

    // Thay bằng Measurement ID thật của lịch tuần cửu
    "/lichtuancuu/": "G-REPLACE_WITH_LICHTUANCUU_ID"
  };

  // Lấy đường dẫn hiện tại
  function getMeasurementId(pathname) {
    var path = pathname || "/";

    // Chuẩn hóa đường dẫn có dấu /
    if (path.charAt(path.length - 1) !== "/") {
      path += "/";
    }

    return GA4_BY_PATH[path] || null;
  }

  var measurementId = getMeasurementId(
    window.location.pathname
  );

  // Không cấu hình thì không tải Google Analytics
  if (
    !measurementId ||
    measurementId.indexOf("REPLACE_WITH") !== -1
  ) {
    return;
  }

  // Tránh tải Google Analytics nhiều lần
  if (window.__sharedGa4Loaded) {
    return;
  }

  window.__sharedGa4Loaded = true;

  // Khởi tạo Google Analytics
  window.dataLayer = window.dataLayer || [];

  window.gtag = window.gtag || function () {
    window.dataLayer.push(arguments);
  };

  window.gtag("js", new Date());

  // Gửi dữ liệu đến Measurement ID tương ứng
  window.gtag("config", measurementId);

  // Tải Google Analytics script
  var script = document.createElement("script");

  script.async = true;

  script.src =
    "https://www.googletagmanager.com/gtag/js?id=" +
    encodeURIComponent(measurementId);

  document.head.appendChild(script);
})();

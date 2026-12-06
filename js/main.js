/**
 * 微暖手作蛋糕屋 Warm Crumb Studio - 主互動腳本
 * 包含：手機版選單、產品分類篩選、尺寸價格切換、FAQ 手風琴、GTM dataLayer (whatsapp_click)
 */

(function () {
  "use strict";

  // 請在此統一設定你的 WhatsApp 號碼（不含 + 號或橫線，例如 85265421234）
  var WHATSAPP_NUMBER = "8526542xxxx";

  // 1. 手機版導覽列切換
  var navToggle = document.querySelector(".nav-toggle");
  var mainNav = document.querySelector(".main-nav");

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // 2. 產品分類篩選（products.html）
  var filterButtons = document.querySelectorAll(".filter-btn");
  var productCards = document.querySelectorAll(".product-card");

  if (filterButtons.length > 0 && productCards.length > 0) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var filterValue = btn.getAttribute("data-filter");

        filterButtons.forEach(function (b) {
          b.classList.remove("active");
        });
        btn.classList.add("active");

        productCards.forEach(function (card) {
          var category = card.getAttribute("data-category");
          if (filterValue === "all" || category === filterValue) {
            card.classList.remove("is-hidden");
          } else {
            card.classList.add("is-hidden");
          }
        });
      });
    });
  }

  // 3. 蛋糕尺寸與價錢切換，並同步更新 WhatsApp 落單連結
  var sizeSelectors = document.querySelectorAll(".size-selector");

  sizeSelectors.forEach(function (selector) {
    var sizeBtns = selector.querySelectorAll(".size-btn");
    var card = selector.closest(".product-card");
    if (!card) return;

    var priceEl = card.querySelector(".product-price");
    var waBtn = card.querySelector("[data-whatsapp-btn]");
    var productName = card.getAttribute("data-product-name") || "手工蛋糕";

    sizeBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        sizeBtns.forEach(function (b) {
          b.classList.remove("active");
        });
        btn.classList.add("active");

        var sizeLabel = btn.getAttribute("data-size");
        var priceValue = btn.getAttribute("data-price");

        if (priceEl && priceValue) {
          priceEl.textContent = "HK$" + priceValue;
        }

        if (waBtn) {
          var message =
            "你好！我想訂購【" +
            productName +
            "】（" +
            sizeLabel +
            "｜HK$" +
            priceValue +
            "），請問邊日可以取貨或送貨？";
          waBtn.setAttribute(
            "href",
            "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message)
          );
          waBtn.setAttribute("data-size", sizeLabel);
          waBtn.setAttribute("data-price", priceValue);
        }
      });
    });
  });

  // 4. 常見問題手風琴（products.html / about.html）
  var faqQuestions = document.querySelectorAll(".faq-question");

  faqQuestions.forEach(function (questionBtn) {
    questionBtn.addEventListener("click", function () {
      var item = questionBtn.closest(".faq-item");
      var answer = item ? item.querySelector(".faq-answer") : null;
      if (!item || !answer) return;

      var isOpen = item.classList.toggle("open");
      questionBtn.setAttribute("aria-expanded", String(isOpen));
      answer.style.maxHeight = isOpen ? answer.scrollHeight + "px" : "0px";
    });
  });

  // 5. GTM dataLayer 事件追蹤：whatsapp_click（用於傳送至 GA4）
  var whatsappLinks = document.querySelectorAll('a[href*="wa.me"], [data-whatsapp-btn]');

  whatsappLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "whatsapp_click",
        page_title: document.title,
        page_path: window.location.pathname,
        button_location: link.getAttribute("data-location") || "general",
        product_name: link.getAttribute("data-product") || "",
        product_size: link.getAttribute("data-size") || "",
        product_price: link.getAttribute("data-price") || "",
        link_url: link.getAttribute("href") || ""
      });
    });
  });
})();

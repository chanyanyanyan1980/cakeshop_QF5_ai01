/**
 * 暖焙小館 WarmCrumb Bakery — 主互動腳本
 * 包含：WhatsApp 落單連結動態生成、GTM dataLayer (whatsapp_click)、
 *       產品分類篩選、尺寸價格切換、FAQ 摺疊及日夜間模式切換
 */

(function () {
  'use strict';

  var WHATSAPP_NUMBER = '8526542xxxx';

  // 確保 dataLayer 已初始化
  window.dataLayer = window.dataLayer || [];

  /**
   * 推送 whatsapp_click 事件到 GTM dataLayer（供 GA4 觸發器使用）
   */
  function trackWhatsAppClick(el) {
    var payload = {
      event: 'whatsapp_click',
      button_location: el.getAttribute('data-location') || 'unknown',
      product_name: el.getAttribute('data-product') || '一般查詢',
      product_size: el.getAttribute('data-size') || '',
      product_price: el.getAttribute('data-price') || '',
      page_path: window.location.pathname
    };
    window.dataLayer.push(payload);
  }

  // 全域監聽所有 WhatsApp 落單及查詢連結
  document.addEventListener('click', function (e) {
    var waLink = e.target.closest('a[href*="wa.me"], [data-wa-order]');
    if (waLink) {
      trackWhatsAppClick(waLink);
    }
  });

  // 手機版導覽列開關
  var mobileMenuBtn = document.getElementById('mobileMenuBtn');
  var navLinks = document.getElementById('navLinks');
  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', function () {
      var isOpen = navLinks.classList.toggle('open');
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // 日夜間模式切換（預設淺色模式）
  var themeToggle = document.getElementById('themeToggle');
  var savedTheme = null;
  try {
    savedTheme = localStorage.getItem('warmcrumb_theme');
  } catch (err) {
    savedTheme = null;
  }

  if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    if (themeToggle) themeToggle.textContent = '☀️';
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      var nextTheme = isDark ? 'light' : 'dark';
      if (nextTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggle.textContent = '☀️';
      } else {
        document.documentElement.removeAttribute('data-theme');
        themeToggle.textContent = '🌙';
      }
      try {
        localStorage.setItem('warmcrumb_theme', nextTheme);
      } catch (err) {
        // 忽略無痕模式儲存限制
      }
    });
  }

  // 產品頁：分類篩選
  var filterButtons = document.querySelectorAll('.filter-btn');
  var productCards = document.querySelectorAll('.product-card[data-category]');
  if (filterButtons.length > 0 && productCards.length > 0) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterButtons.forEach(function (b) {
          b.classList.remove('active');
        });
        btn.classList.add('active');

        var target = btn.getAttribute('data-filter');
        productCards.forEach(function (card) {
          var category = card.getAttribute('data-category');
          if (target === 'all' || category === target) {
            card.classList.remove('hidden');
          } else {
            card.classList.add('hidden');
          }
        });
      });
    });
  }

  // 產品頁 & 首頁：尺寸切換及更新 WhatsApp 落單連結
  var sizeSelectors = document.querySelectorAll('.size-selector');
  sizeSelectors.forEach(function (selector) {
    var card = selector.closest('.product-card');
    if (!card) return;

    var pills = selector.querySelectorAll('.size-pill');
    var priceEl = card.querySelector('.product-price');
    var waBtn = card.querySelector('[data-wa-order]');
    var productTitle = card.getAttribute('data-product-name') || '';

    pills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        pills.forEach(function (p) {
          p.classList.remove('active');
        });
        pill.classList.add('active');

        var size = pill.getAttribute('data-size');
        var price = pill.getAttribute('data-price');

        if (priceEl) {
          priceEl.textContent = 'HK$' + price;
        }

        if (waBtn) {
          waBtn.setAttribute('data-size', size);
          waBtn.setAttribute('data-price', 'HK$' + price);
          var msg = '你好！我想訂購「' + productTitle + '」（' + size + ' HK$' + price + '），請問最快幾時可以取餅？';
          waBtn.setAttribute('href', 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(msg));
        }
      });
    });
  });

  // 自我介紹頁：FAQ 手風琴展開 / 收合
  var faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function (item) {
    var btn = item.querySelector('.faq-question');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      faqItems.forEach(function (other) {
        other.classList.remove('open');
      });
      if (!isOpen) {
        item.classList.add('open');
      }
    });
  });
})();

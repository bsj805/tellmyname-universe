// consent.js — Google Consent Mode v2 + Funding Choices / UMP CMP & 14-Language Fallback Modal
(function () {
  const CONSENT_KEY = 'tellmyname_consent_v2';
  const CONSENT_I18N = {
  "ko": {
    "title": "🍪 개인정보 및 쿠키 설정",
    "desc": "본 서비스는 Google AdSense 광고 게재와 사이트 통계를 위해 쿠키를 사용할 수 있습니다. 입력한 이름은 서버에 저장되지 않으며, 아래에서 맞춤형 또는 비맞춤형 광고를 선택할 수 있습니다.",
    "allowAll": "모든 쿠키 및 맞춤형 광고 허용 (권장)",
    "essentialOnly": "필수 기능만 허용 (비맞춤형 광고 게재)",
    "save": "저장하기",
    "close": "닫기"
  },
  "en": {
    "title": "🍪 Privacy & Cookie Settings",
    "desc": "This service may use cookies for Google AdSense ads and site analytics. The name you enter is never stored on our servers, and you can choose personalized or non-personalized ads below.",
    "allowAll": "Allow all cookies & personalized ads (Recommended)",
    "essentialOnly": "Essential only (Non-personalized ads)",
    "save": "Save",
    "close": "Close"
  },
  "ja": {
    "title": "🍪 プライバシーとCookie設定",
    "desc": "当サービスでは、Google AdSenseの広告配信とサイト解析のためにCookieを使用する場合があります。入力した名前はサーバーに保存されません。下からパーソナライズ広告または非パーソナライズ広告を選択できます。",
    "allowAll": "すべてのCookieとパーソナライズ広告を許可（推奨）",
    "essentialOnly": "必須機能のみ許可（非パーソナライズ広告）",
    "save": "保存する",
    "close": "閉じる"
  },
  "zh": {
    "title": "🍪 隐私与 Cookie 设置",
    "desc": "本服务可能会使用 Cookie 来展示 Google AdSense 广告和统计网站数据。您输入的姓名不会保存在服务器上，您可以在下方选择个性化或非个性化广告。",
    "allowAll": "允许所有 Cookie 及个性化广告（推荐）",
    "essentialOnly": "仅允许必要功能（非个性化广告）",
    "save": "保存",
    "close": "关闭"
  },
  "es": {
    "title": "🍪 Privacidad y configuración de cookies",
    "desc": "Este servicio puede usar cookies para los anuncios de Google AdSense y estadísticas del sitio. El nombre que ingresas no se guarda en nuestros servidores y abajo puedes elegir anuncios personalizados o no personalizados.",
    "allowAll": "Permitir todas las cookies y anuncios personalizados (Recomendado)",
    "essentialOnly": "Solo esenciales (Anuncios no personalizados)",
    "save": "Guardar",
    "close": "Cerrar"
  },
  "fr": {
    "title": "🍪 Confidentialité et gestion des cookies",
    "desc": "Ce service peut utiliser des cookies pour les annonces Google AdSense et les statistiques du site. Le nom saisi n'est jamais enregistré sur nos serveurs et vous pouvez choisir ci-dessous des annonces personnalisées ou non.",
    "allowAll": "Autoriser tous les cookies et les annonces personnalisées (Recommandé)",
    "essentialOnly": "Essentiels uniquement (Annonces non personnalisées)",
    "save": "Enregistrer",
    "close": "Fermer"
  },
  "de": {
    "title": "🍪 Datenschutz- & Cookie-Einstellungen",
    "desc": "Dieser Dienst kann Cookies für Google AdSense-Anzeigen und Website-Statistiken verwenden. Der eingegebene Name wird nicht auf unseren Servern gespeichert. Unten können Sie personalisierte oder nicht personalisierte Werbung wählen.",
    "allowAll": "Alle Cookies & personalisierte Werbung erlauben (Empfohlen)",
    "essentialOnly": "Nur essenzielle Funktionen (Nicht personalisierte Werbung)",
    "save": "Speichern",
    "close": "Schließen"
  },
  "it": {
    "title": "🍪 Privacy e impostazioni dei cookie",
    "desc": "Questo servizio può utilizzare cookie per gli annunci Google AdSense e le statistiche del sito. Il nome inserito non viene salvato sui nostri server e qui sotto puoi scegliere annunci personalizzati o non personalizzati.",
    "allowAll": "Consenti tutti i cookie e gli annunci personalizzati (Consigliato)",
    "essentialOnly": "Solo essenziali (Annunci non personalizzati)",
    "save": "Salva",
    "close": "Chiudi"
  },
  "pt": {
    "title": "🍪 Privacidade e configurações de cookies",
    "desc": "Este serviço pode usar cookies para anúncios do Google AdSense e estatísticas do site. O nome digitado não é salvo em nossos servidores, e abaixo você pode escolher anúncios personalizados ou não personalizados.",
    "allowAll": "Permitir todos os cookies e anúncios personalizados (Recomendado)",
    "essentialOnly": "Apenas essenciais (Anúncios não personalizados)",
    "save": "Salvar",
    "close": "Fechar"
  },
  "ru": {
    "title": "🍪 Настройки конфиденциальности и cookie",
    "desc": "Этот сервис может использовать файлы cookie для рекламы Google AdSense и статистики сайта. Введённое имя не сохраняется на наших серверах, а ниже можно выбрать персонализированную или обычную рекламу.",
    "allowAll": "Разрешить все cookie и персонализированную рекламу (рекомендуется)",
    "essentialOnly": "Только необходимые функции (неперсонализированная реклама)",
    "save": "Сохранить",
    "close": "Закрыть"
  },
  "hi": {
    "title": "🍪 गोपनीयता और कुकी सेटिंग्स",
    "desc": "यह सेवा Google AdSense विज्ञापनों और साइट विश्लेषण के लिए कुकीज़ का उपयोग कर सकती है। आपका दर्ज किया गया नाम हमारे सर्वर पर सेव नहीं होता है और नीचे आप वैयक्तिकृत या गैर-वैयक्तिकृत विज्ञापन चुन सकते हैं।",
    "allowAll": "सभी कुकीज़ और वैयक्तिकृत विज्ञापन अनुमत करें (सुझाया गया)",
    "essentialOnly": "केवल आवश्यक सुविधाएँ (गैर-वैयक्तिकृत विज्ञापन)",
    "save": "सहेजें",
    "close": "बंद करें"
  },
  "vi": {
    "title": "🍪 Cài đặt quyền riêng tư & cookie",
    "desc": "Dịch vụ này có thể sử dụng cookie cho quảng cáo Google AdSense và thống kê trang web. Tên bạn nhập không được lưu trên máy chủ, và bạn có thể chọn quảng cáo cá nhân hóa hoặc không cá nhân hóa bên dưới.",
    "allowAll": "Cho phép tất cả cookie & quảng cáo cá nhân hóa (Khuyến nghị)",
    "essentialOnly": "Chỉ chức năng thiết yếu (Quảng cáo không cá nhân hóa)",
    "save": "Lưu lại",
    "close": "Đóng"
  },
  "id": {
    "title": "🍪 Pengaturan Privasi & Cookie",
    "desc": "Layanan ini dapat menggunakan cookie untuk iklan Google AdSense dan statistik situs. Nama yang Anda masukkan tidak disimpan di server kami, dan di bawah ini Anda dapat memilih iklan yang dipersonalisasi atau tidak.",
    "allowAll": "Izinkan semua cookie & iklan yang dipersonalisasi (Disarankan)",
    "essentialOnly": "Hanya fungsi penting (Iklan tidak dipersonalisasi)",
    "save": "Simpan",
    "close": "Tutup"
  },
  "ms": {
    "title": "🍪 Tetapan Privasi & Kuki",
    "desc": "Perkhidmatan ini mungkin menggunakan kuki untuk iklan Google AdSense dan statistik laman. Nama yang anda masukkan tidak disimpan di pelayan kami, dan di bawah ini anda boleh memilih iklan diperibadikan atau tidak diperibadikan.",
    "allowAll": "Benarkan semua kuki & iklan diperibadikan (Disyorkan)",
    "essentialOnly": "Fungsi asas sahaja (Iklan tidak diperibadikan)",
    "save": "Simpan",
    "close": "Tutup"
  }
};

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;

  const saved = (function () {
    try { return localStorage.getItem(CONSENT_KEY) || localStorage.getItem('myhome_consent_v1') || 'all'; }
    catch (_) { return 'all'; }
  })();

  function applyConsentState(mode, isUpdate) {
    const granted = mode !== 'essential';
    const state = {
      ad_storage: granted ? 'granted' : 'denied',
      ad_user_data: granted ? 'granted' : 'denied',
      ad_personalization: granted ? 'granted' : 'denied',
      analytics_storage: granted ? 'granted' : 'denied',
      wait_for_update: 500
    };
    gtag('consent', isUpdate ? 'update' : 'default', state);
    window.adsbygoogle = window.adsbygoogle || [];
    window.adsbygoogle.requestNonPersonalizedAds = granted ? 0 : 1;
  }

  applyConsentState(saved, false);

  function getActiveLang() {
    try {
      const sel = document.getElementById('lang-select') || document.getElementById('language-select');
      if (sel && sel.value && CONSENT_I18N[sel.value]) return sel.value;
      const q = new URLSearchParams(window.location.search || '').get('lang');
      if (q && CONSENT_I18N[q]) return q;
      const docLang = (document.documentElement.lang || '').slice(0, 2).toLowerCase();
      if (docLang && CONSENT_I18N[docLang]) return docLang;
    } catch (_) {}
    return 'ko';
  }

  function openPrivacySettings(e) {
    if (e && e.preventDefault) e.preventDefault();
    if (typeof window.googlefc !== 'undefined' && window.googlefc.showRevocationMessage) {
      window.googlefc.showRevocationMessage();
    } else {
      showFallbackConsentModal();
    }
  }

  function showFallbackConsentModal() {
    let existingModal = document.getElementById('consent-modal-root');
    if (existingModal) existingModal.remove();

    const currentConsent = localStorage.getItem(CONSENT_KEY) || localStorage.getItem('myhome_consent_v1') || 'all';
    const lang = getActiveLang();
    const d = CONSENT_I18N[lang] || CONSENT_I18N.en;

    const modal = document.createElement('div');
    modal.id = 'consent-modal-root';
    modal.innerHTML = `
      <div style="position:fixed;inset:0;background:rgba(0,0,0,0.72);z-index:999999;display:flex;align-items:center;justify-content:center;padding:16px;">
        <div style="background:#1e293b;border:1px solid #334155;border-radius:20px;max-width:480px;width:100%;padding:24px;box-shadow:0 20px 40px rgba(0,0,0,0.5);font-family:sans-serif;color:#f8fafc;position:relative;">
          <h3 style="font-size:18px;font-weight:800;margin:0 0 10px 0;color:#38bdf8;">${d.title}</h3>
          <p style="font-size:13px;line-height:1.6;color:#94a3b8;margin:0 0 16px 0;">${d.desc}</p>
          <div style="background:#0f172a;border:1px solid #334155;border-radius:12px;padding:12px;margin-bottom:16px;">
            <label style="display:flex;align-items:center;gap:10px;font-size:13px;font-weight:600;cursor:pointer;margin-bottom:8px;color:#e2e8f0;">
              <input type="radio" name="consent-choice" value="all" ${currentConsent !== 'essential' ? 'checked' : ''} />
              ${d.allowAll}
            </label>
            <label style="display:flex;align-items:center;gap:10px;font-size:13px;font-weight:600;cursor:pointer;color:#e2e8f0;">
              <input type="radio" name="consent-choice" value="essential" ${currentConsent === 'essential' ? 'checked' : ''} />
              ${d.essentialOnly}
            </label>
          </div>
          <div style="display:flex;gap:8px;justify-content:flex-end;">
            <button id="consent-save-btn" style="background:#38bdf8;color:#042f2e;border:none;border-radius:10px;padding:10px 18px;font-size:13px;font-weight:700;cursor:pointer;">${d.save}</button>
            <button id="consent-close-btn" style="background:#334155;color:#cbd5e1;border:none;border-radius:10px;padding:10px 14px;font-size:13px;font-weight:600;cursor:pointer;">${d.close}</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    document.getElementById('consent-save-btn').onclick = () => {
      const selected = modal.querySelector('input[name="consent-choice"]:checked')?.value || 'all';
      try {
        localStorage.setItem(CONSENT_KEY, selected);
        localStorage.setItem('myhome_consent_v1', selected);
      } catch (_) {}
      applyConsentState(selected, true);
      modal.remove();
    };

    document.getElementById('consent-close-btn').onclick = () => modal.remove();
  }

  function bindConsentButtons() {
    document.querySelectorAll('[data-consent-settings]').forEach(btn => {
      btn.removeEventListener('click', openPrivacySettings);
      btn.addEventListener('click', openPrivacySettings);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindConsentButtons);
  } else {
    bindConsentButtons();
  }

  window.openPrivacySettings = openPrivacySettings;
})();

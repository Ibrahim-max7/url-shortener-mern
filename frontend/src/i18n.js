import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

const resources = {
  en: {
    translation: {
      title: "URL Shortener",
      placeholder: "Enter URL to shorten",
      shortenBtn: "Shorten",
      yourShortUrl: "Your Shortened URL:",
      copy: "Copy",
      copied: "Copied!",
      qrCode: "QR Code:",
      scanQr: "Scan the QR code:",
      downloadQr: "Download QR Code",
      error: "Error shortening URL",
    },
  },
  ar: {
    translation: {
      title: "مختصر الروابط",
      placeholder: "أدخل الرابط لاختصاره",
      shortenBtn: "اختصار",
      yourShortUrl: "الرابط المختصر:",
      copy: "نسخ",
      copied: "تم النسخ!",
      qrCode: "رمز QR:",
      scanQr: "امسح رمز QR:",
      downloadQr: "تحميل رمز QR",
      error: "خطأ في اختصار الرابط",
    },
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "en",
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;

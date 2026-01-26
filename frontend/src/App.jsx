import { useState } from "react";
import { useTranslation } from "react-i18next";
import axios from "axios";
import QRCode from "react-qr-code";
import QRCodeGenerator from "qrcode";

const API_BASE_URL = import.meta.env.VITE_BACKEND_URL;

function App() {
  const { t, i18n } = useTranslation();
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const [qrImage, setQrImage] = useState("");

  const isArabic = i18n.language === "ar";

  const toggleLanguage = () => {
    i18n.changeLanguage(isArabic ? "en" : "ar");
  };

  const handleShortenUrl = async () => {
    if (!url) return;
    try {
      const response = await axios.post(`${API_BASE_URL}/shorten`, {
        originalUrl: url,
      });
      const newShortUrl = response.data.shortUrl;
      setShortUrl(newShortUrl);
      setCopied(false);
      const qrCodeDataUrl = await QRCodeGenerator.toDataURL(newShortUrl);
      setQrImage(qrCodeDataUrl);
    } catch (error) {
      console.log("Error shortening URL:", error);
      alert(t("error"));
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(shortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-6 gap-6 bg-gray-900 text-white"
      dir={isArabic ? "rtl" : "ltr"}
    >
      <button onClick={toggleLanguage} className="absolute top-4 right-4 btn btn-outline btn-sm">
        {isArabic ? "English" : "العربية"}
      </button>

      <h1 className="text-3xl font-bold mb-6 text-center">{t("title")}</h1>

      <div className="flex flex-col gap-4 w-full max-w-3xl">
        <input
          className="input input-success w-full"
          type="text"
          placeholder={t("placeholder")}
          onChange={(e) => setUrl(e.target.value)}
        />
        <button className="btn btn-primary w-full" onClick={handleShortenUrl}>
          {t("shortenBtn")}
        </button>
      </div>

      {shortUrl && (
        <div className="flex flex-col items-center max-w-3xl mt-6 w-full">
          <p className="font-medium mb-2">{t("yourShortUrl")}</p>
          <a
            className="link link-primary break-all"
            href={shortUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {shortUrl}
          </a>
          <button
            onClick={handleCopy}
            className={`btn mt-4 w-full ${copied ? "btn-success" : "btn-primary"}`}
          >
            {copied ? t("copied") : t("copy")}
          </button>
          <div className="mt-6">
            <h2 className="bg-white text-gray-800 p-4 rounded-lg shadow">{t("qrCode")}</h2>
            <p className="mb-2 text-center font-semibold">{t("scanQr")}</p>
            <QRCode value={shortUrl} size={180} bgColor="#ffffff" fgColor="#000000" />
          </div>
          {qrImage && (
            <a href={qrImage} download="qrcode.png" className="btn btn-accent mt-4 w-full">
              {t("downloadQr")}
            </a>
          )}
        </div>
      )}
    </div>
  );
}

export default App;

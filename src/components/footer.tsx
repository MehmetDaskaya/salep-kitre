import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Instagram,
  Twitter,
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-amber-700 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">SG</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">Sabri Güzel</h3>
                <p className="text-amber-400">Salep ve Kitre Ticarethanesi</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Türkiye&apos;nin en kaliteli salep ve kitre ürünleri için
              güvenilir adresiniz. Geleneksel yöntemlerle üretilen doğal
              ürünlerimizle hizmetinizdeyiz.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-gray-400 hover:text-amber-400 transition-colors duration-200"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-amber-400 transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-amber-400 transition-colors duration-200"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-amber-400">
              Hızlı Linkler
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-gray-300 hover:text-amber-400 transition-colors duration-200"
                >
                  Ana Sayfa
                </Link>
              </li>
              <li>
                <Link
                  href="/salep-tarifi"
                  className="text-gray-300 hover:text-amber-400 transition-colors duration-200"
                >
                  Salep Tarifi
                </Link>
              </li>
              <li>
                <Link
                  href="/dondurma-tarifi"
                  className="text-gray-300 hover:text-amber-400 transition-colors duration-200"
                >
                  Dondurma Tarifi
                </Link>
              </li>
              <li>
                <Link
                  href="/kitre"
                  className="text-gray-300 hover:text-amber-400 transition-colors duration-200"
                >
                  Kitre
                </Link>
              </li>
              <li>
                <Link
                  href="/iletisim"
                  className="text-gray-300 hover:text-amber-400 transition-colors duration-200"
                >
                  İletişim
                </Link>
              </li>
            </ul>
          </div>

          {/* İletişim Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-amber-400">
              İletişim Bilgileri
            </h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-gray-300 text-sm">
                    Fatih Mahallesi No: 123
                    <br />
                    Bucak / Burdur, Türkiye
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-amber-400 flex-shrink-0" />
                <a
                  href="tel:+905551234567"
                  className="text-gray-300 hover:text-amber-400 transition-colors duration-200 text-sm"
                >
                  +90 555 123 45 67
                </a>
              </div>

              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-amber-400 flex-shrink-0" />
                <a
                  href="mailto:info@sabriguzel.com"
                  className="text-gray-300 hover:text-amber-400 transition-colors duration-200 text-sm"
                >
                  info@sabriguzel.com
                </a>
              </div>

              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-amber-400 flex-shrink-0" />
                <div className="text-gray-300 text-sm">
                  <p>Pazartesi - Cuma: 08:00 - 18:00</p>
                  <p>Cumartesi: 09:00 - 16:00</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {currentYear} Sabri Güzel Salep ve Kitre Ticarethanesi. Tüm
              hakları saklıdır.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link
                href="/privacy"
                className="text-gray-400 hover:text-amber-400 transition-colors duration-200 text-sm"
              >
                Gizlilik Politikası
              </Link>
              <Link
                href="/terms"
                className="text-gray-400 hover:text-amber-400 transition-colors duration-200 text-sm"
              >
                Kullanım Şartları
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { Metadata } from "next";
import Link from "next/link";
import { Clock, Users, Star, ChefHat } from "lucide-react";

export const metadata: Metadata = {
  title: "Dondurma Tarifi",
  description:
    "Salep ile yapılan geleneksel Türk dondurması tarifi. Evde kolayca hazırlayabileceğiniz lezzetli dondurma tarifi ve püf noktaları.",
  keywords: [
    "dondurma tarifi",
    "türk dondurması",
    "salep dondurması",
    "evde dondurma yapımı",
    "geleneksel dondurma",
  ],
  openGraph: {
    title: "Dondurma Tarifi - Salep ile Geleneksel Türk Dondurması",
    description:
      "Evde kolayca hazırlayabileceğiniz lezzetli dondurma tarifi ve püf noktaları.",
  },
};

export default function DondurmaTarifiPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-blue-100 py-16 md:py-20">
        <div className="container text-center">
          <h1 className="heading-1 mb-6 text-blue-900">Dondurma Tarifi</h1>
          <p className="text-lg md:text-xl text-blue-800 max-w-3xl mx-auto text-body">
            Salep ile yapılan geleneksel Türk dondurması, benzersiz kıvamı ve
            lezzeti ile yaz aylarının vazgeçilmez tatlısıdır.
          </p>

          {/* Recipe Info */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 max-w-2xl mx-auto">
            <div className="bg-white/50 rounded-lg p-4">
              <Clock className="w-6 h-6 text-blue-700 mx-auto mb-2" />
              <p className="text-sm font-medium text-blue-900">Hazırlama</p>
              <p className="text-lg font-bold text-blue-800">30 dk</p>
            </div>
            <div className="bg-white/50 rounded-lg p-4">
              <Users className="w-6 h-6 text-blue-700 mx-auto mb-2" />
              <p className="text-sm font-medium text-blue-900">Porsiyon</p>
              <p className="text-lg font-bold text-blue-800">6 kişi</p>
            </div>
            <div className="bg-white/50 rounded-lg p-4">
              <Star className="w-6 h-6 text-blue-700 mx-auto mb-2" />
              <p className="text-sm font-medium text-blue-900">Zorluk</p>
              <p className="text-lg font-bold text-blue-800">Orta</p>
            </div>
            <div className="bg-white/50 rounded-lg p-4">
              <ChefHat className="w-6 h-6 text-blue-700 mx-auto mb-2" />
              <p className="text-sm font-medium text-blue-900">Tür</p>
              <p className="text-lg font-bold text-blue-800">Tatlı</p>
            </div>
          </div>
        </div>
      </section>

      {/* Recipe Content */}
      <section className="py-16 md:py-20">
        <div className="container max-w-4xl">
          {/* Recipe Description */}
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              Salep ile yapılan dondurma, geleneksel Türk mutfağının en özel
              tatlılarından biridir. Salep sayesinde dondurma kristalleşmez ve
              yumuşak kıvamını korur.
            </p>

            {/* Ingredients */}
            <div className="bg-blue-50 rounded-2xl p-8 mb-8">
              <h2 className="heading-2 mb-6 text-blue-900">Malzemeler</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                  <span className="text-gray-700">1 litre tam yağlı süt</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                  <span className="text-gray-700">1 su bardağı şeker</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                  <span className="text-gray-700">
                    2 yemek kaşığı salep tozu
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                  <span className="text-gray-700">1 paket vanilya</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                  <span className="text-gray-700">1 çay kaşığı tuz</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                  <span className="text-gray-700">
                    1 yumurta sarısı (opsiyonel)
                  </span>
                </div>
              </div>
            </div>

            {/* Instructions */}
            <div className="mb-8">
              <h2 className="heading-2 mb-6 text-blue-900">Hazırlanışı</h2>
              <div className="space-y-6">
                <div className="flex space-x-4">
                  <div className="w-8 h-8 bg-blue-700 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                    1
                  </div>
                  <div>
                    <p className="text-gray-700 leading-relaxed">
                      Sütü tencereye koyun ve orta ateşte ısıtmaya başlayın. Süt
                      kaynamaya başlamadan önce altını kısın.
                    </p>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <div className="w-8 h-8 bg-blue-700 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                    2
                  </div>
                  <div>
                    <p className="text-gray-700 leading-relaxed">
                      Ayrı bir kapta salep tozunu, şekeri ve tuzu karıştırın.
                      Sütten bir miktar alıp bu karışıma ekleyin ve iyice
                      karıştırarak pürüzsüz bir kıvam elde edin.
                    </p>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <div className="w-8 h-8 bg-blue-700 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                    3
                  </div>
                  <div>
                    <p className="text-gray-700 leading-relaxed">
                      Hazırladığınız karışımı tenceredeki süte yavaş yavaş
                      ekleyin ve sürekli karıştırın. Topaklanma olmaması için
                      karıştırmaya devam edin.
                    </p>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <div className="w-8 h-8 bg-blue-700 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                    4
                  </div>
                  <div>
                    <p className="text-gray-700 leading-relaxed">
                      Karışımı kısık ateşte yaklaşık 20-25 dakika, koyulaşana
                      kadar pişirin. Sürekli karıştırmayı unutmayın.
                    </p>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <div className="w-8 h-8 bg-blue-700 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                    5
                  </div>
                  <div>
                    <p className="text-gray-700 leading-relaxed">
                      Kıvamı koyulaştığında vanilyayı ekleyin ve 1-2 dakika daha
                      pişirin. Ocaktan alın ve soğumaya bırakın.
                    </p>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <div className="w-8 h-8 bg-blue-700 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                    6
                  </div>
                  <div>
                    <p className="text-gray-700 leading-relaxed">
                      Soğuyan karışımı dondurma makinesine koyun ve dondurma
                      kıvamına gelene kadar çalıştırın. Makineniz yoksa derin
                      dondurucuda 2-3 saat bekletin.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tips */}
            <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-8 mb-8">
              <h2 className="heading-2 mb-6 text-blue-900">Püf Noktaları</h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <span className="text-blue-600 text-lg">💡</span>
                  <p className="text-gray-700">
                    <strong>Kaliteli salep tozu</strong> kullanmak, dondurmanın
                    kristalleşmemesini ve yumuşak kıvamını korumasını sağlar.
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-blue-600 text-lg">💡</span>
                  <p className="text-gray-700">
                    <strong>Sürekli karıştırmak</strong>, topaklanmayı önler ve
                    daha pürüzsüz bir kıvam elde etmenizi sağlar.
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-blue-600 text-lg">💡</span>
                  <p className="text-gray-700">
                    Dondurma makineniz yoksa, karışımı{" "}
                    <strong>her 30 dakikada bir karıştırarak</strong> derin
                    dondurucuda dondurmayı deneyebilirsiniz.
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-blue-600 text-lg">💡</span>
                  <p className="text-gray-700">
                    Servis öncesi dondurmayı <strong>5-10 dakika</strong>{" "}
                    buzdolabında bekletmek, daha yumuşak bir kıvam sağlar.
                  </p>
                </div>
              </div>
            </div>

            {/* Final Note */}
            <div className="text-center bg-white rounded-2xl shadow-lg p-8">
              <p className="text-xl text-gray-700 mb-4">
                Afiyet olsun! Kaliteli salep tozu için bizimle iletişime geçin.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/iletisim"
                  className="btn-primary inline-flex items-center space-x-2"
                >
                  <span>İletişime Geç</span>
                  <span>→</span>
                </Link>
                <Link
                  href="/salep-tarifi"
                  className="btn-secondary inline-flex items-center space-x-2"
                >
                  <span>Salep Tarifi</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

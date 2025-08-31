import Image from "next/image";
import { Metadata } from "next";
import Link from "next/link";
import { Clock, Users, Star, ChefHat } from "lucide-react";

export const metadata: Metadata = {
  title: "Salep Tarifi",
  description:
    "Geleneksel Türk salep tarifi. Evde kolayca hazırlayabileceğiniz lezzetli salep tarifi ve püf noktaları. Sabri Güzel kaliteli salep tozu ile.",
  keywords: [
    "salep tarifi",
    "türk salep",
    "evde salep yapımı",
    "salep tozu",
    "geleneksel içecek",
  ],
  openGraph: {
    title: "Salep Tarifi - Geleneksel Türk İçeceği",
    description:
      "Evde kolayca hazırlayabileceğiniz lezzetli salep tarifi ve püf noktaları.",
  },
};

export default function SalepTarifiPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-amber-50 to-amber-100 py-16 md:py-20">
        <div className="container text-center">
          <h1 className="heading-1 mb-6">Salep Tarifi</h1>
          <p className="text-lg md:text-xl text-amber-800 max-w-3xl mx-auto text-body">
            Geleneksel Türk mutfağının vazgeçilmez lezzeti salep, özellikle kış
            aylarında içimizi ısıtan sıcak bir içecektir.
          </p>

          {/* Recipe Info */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 max-w-2xl mx-auto">
            <div className="bg-white/50 rounded-lg p-4">
              <Clock className="w-6 h-6 text-amber-700 mx-auto mb-2" />
              <p className="text-sm font-medium text-amber-900">Hazırlama</p>
              <p className="text-lg font-bold text-amber-800">20 dk</p>
            </div>
            <div className="bg-white/50 rounded-lg p-4">
              <Users className="w-6 h-6 text-amber-700 mx-auto mb-2" />
              <p className="text-sm font-medium text-amber-900">Porsiyon</p>
              <p className="text-lg font-bold text-amber-800">4 kişi</p>
            </div>
            <div className="bg-white/50 rounded-lg p-4">
              <Star className="w-6 h-6 text-amber-700 mx-auto mb-2" />
              <p className="text-sm font-medium text-amber-900">Zorluk</p>
              <p className="text-lg font-bold text-amber-800">Kolay</p>
            </div>
            <div className="bg-white/50 rounded-lg p-4">
              <ChefHat className="w-6 h-6 text-amber-700 mx-auto mb-2" />
              <p className="text-sm font-medium text-amber-900">Tür</p>
              <p className="text-lg font-bold text-amber-800">İçecek</p>
            </div>
          </div>
        </div>
      </section>

      {/* Recipe Content */}
      <section className="py-16 md:py-20">
        <div className="container max-w-4xl">
          {/* Recipe Image */}
          <div className="mb-12 rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="/images/salep-recipe.png"
              alt="Geleneksel Türk salep tarifi - Sıcak salep içeceği hazırlama"
              width={1200}
              height={600}
              className="w-full h-auto"
            />
          </div>

          {/* Recipe Description */}
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              Salep, özellikle kış aylarında içimizi ısıtan geleneksel bir Türk
              içeceğidir. İşte evde kolayca hazırlayabileceğiniz salep tarifi:
            </p>

            {/* Ingredients */}
            <div className="bg-amber-50 rounded-2xl p-8 mb-8">
              <h2 className="heading-2 mb-6 text-amber-900">Malzemeler</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-amber-600 rounded-full"></div>
                  <span className="text-gray-700">1 litre süt</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-amber-600 rounded-full"></div>
                  <span className="text-gray-700">
                    2 yemek kaşığı salep tozu
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-amber-600 rounded-full"></div>
                  <span className="text-gray-700">4 yemek kaşığı şeker</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-amber-600 rounded-full"></div>
                  <span className="text-gray-700">1 çay kaşığı tarçın</span>
                </div>
              </div>
              <p className="text-sm text-amber-700 mt-4 italic">
                * Şeker miktarını damak tadınıza göre ayarlayabilirsiniz
              </p>
            </div>

            {/* Instructions */}
            <div className="mb-8">
              <h2 className="heading-2 mb-6 text-amber-900">Hazırlanışı</h2>
              <div className="space-y-6">
                <div className="flex space-x-4">
                  <div className="w-8 h-8 bg-amber-700 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                    1
                  </div>
                  <div>
                    <p className="text-gray-700 leading-relaxed">
                      Bir tencereye sütü koyun ve orta ateşte ısıtmaya başlayın.
                      Süt kaynamaya başlamadan önce altını kısın.
                    </p>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <div className="w-8 h-8 bg-amber-700 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                    2
                  </div>
                  <div>
                    <p className="text-gray-700 leading-relaxed">
                      Ayrı bir kapta salep tozunu ve şekeri karıştırın. Sütten
                      bir miktar alıp bu karışıma ekleyin ve iyice karıştırarak
                      pürüzsüz bir kıvam elde edin.
                    </p>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <div className="w-8 h-8 bg-amber-700 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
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
                  <div className="w-8 h-8 bg-amber-700 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                    4
                  </div>
                  <div>
                    <p className="text-gray-700 leading-relaxed">
                      Karışımı kısık ateşte yaklaşık 15-20 dakika, koyulaşana
                      kadar pişirin. Sürekli karıştırmayı unutmayın, aksi
                      takdirde dibi tutabilir.
                    </p>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <div className="w-8 h-8 bg-amber-700 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                    5
                  </div>
                  <div>
                    <p className="text-gray-700 leading-relaxed">
                      Kıvamı koyulaştığında ocaktan alın ve fincanlara servis
                      yapın. Üzerine tarçın serperek sıcak servis edin.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tips */}
            <div className="bg-gradient-to-r from-amber-50 to-amber-100 rounded-2xl p-8 mb-8">
              <h2 className="heading-2 mb-6 text-amber-900">Püf Noktaları</h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <span className="text-amber-600 text-lg">💡</span>
                  <p className="text-gray-700">
                    <strong>Gerçek salep tozu kullanmak</strong>, içeceğinizin
                    daha lezzetli ve kıvamlı olmasını sağlar. Kaliteli salep
                    tozu için Sabri Güzel Salep ve Kitre Ticarethanesi&apos;ni
                    tercih edebilirsiniz.
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-amber-600 text-lg">💡</span>
                  <p className="text-gray-700">
                    <strong>Sürekli karıştırmak</strong>, topaklanmayı önler ve
                    daha pürüzsüz bir kıvam elde etmenizi sağlar.
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-amber-600 text-lg">💡</span>
                  <p className="text-gray-700">
                    <strong>Şeker miktarını</strong> damak tadınıza göre azaltıp
                    çoğaltabilirsiniz.
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-amber-600 text-lg">💡</span>
                  <p className="text-gray-700">
                    Tarçın dışında, isteğe bağlı olarak üzerine{" "}
                    <strong>hindistan cevizi</strong> veya
                    <strong> dövülmüş fındık</strong> da serpebilirsiniz.
                  </p>
                </div>
              </div>
            </div>

            {/* Final Note */}
            <div className="text-center bg-white rounded-2xl shadow-lg p-8">
              <p className="text-xl text-gray-700 mb-4">
                Afiyet olsun! Sorularınız için bizimle iletişime geçmekten
                çekinmeyin.
              </p>
              <Link
                href="/iletisim"
                className="btn-primary inline-flex items-center space-x-2"
              >
                <span>İletişime Geç</span>
                <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

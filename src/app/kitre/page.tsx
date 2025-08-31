import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Palette, Brush, FlaskConical, Leaf, Star } from "lucide-react";

export const metadata: Metadata = {
  title: "Kitre",
  description:
    "Kitre nedir? Ebru sanatı için özel kitre zamkı, kullanım alanları ve özellikleri. Sabri Güzel kaliteli kitre ürünleri.",
  keywords: [
    "kitre",
    "ebru sanatı",
    "kitre zamkı",
    "türk sanatları",
    "doğal zamk",
    "astragalus",
  ],
  openGraph: {
    title: "Kitre - Ebru Sanatının Vazgeçilmez Malzemesi",
    description:
      "Kitre nedir? Ebru sanatı için özel kitre zamkı ve kullanım alanları hakkında detaylı bilgi.",
  },
};

export default function KitrePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-50 to-green-100 py-16 md:py-20">
        <div className="container text-center">
          <h1 className="heading-1 mb-6 text-green-900">Kitre Nedir?</h1>
          <p className="text-lg md:text-xl text-green-800 max-w-3xl mx-auto text-body">
            Kitre, geleneksel Türk sanatlarından Ebru&apos;nun vazgeçilmez
            malzemesi olan doğal bir zamktır. Astragalus türü bitkilerden elde
            edilir.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-20">
        <div className="container max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="heading-2 mb-6 text-green-900">Kitre Nedir?</h2>
              <div className="space-y-4 text-body">
                <p>
                  Kitre, Astragalus türü dikenli bitkilerin gövdesinden elde
                  edilen doğal bir zamktır. Özellikle Anadolu&apos;nun kurak ve
                  dağlık bölgelerinde yetişen bu bitkilerden, gövdelerine
                  çizikler atılarak kitre zamkı elde edilir.
                </p>
                <p>
                  Kitre, geleneksel Türk sanatlarından biri olan Ebru sanatında
                  önemli bir malzeme olarak kullanılır. Ebru teknesindeki suyun
                  kıvamını artırarak boyaların su üzerinde yüzmesini sağlar.
                </p>
                <p>
                  Ayrıca gıda, ilaç ve kozmetik sektörlerinde de kullanılan
                  kitre, doğal bir kıvam artırıcı ve stabilizatör olarak tercih
                  edilmektedir.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/kitre-main.png"
                  alt="Kitre zamkı - Ebru sanatı için özel doğal zamk"
                  width={800}
                  height={600}
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>

          {/* Uses Section */}
          <div className="mb-16">
            <h2 className="heading-2 mb-8 text-center text-green-900">
              Kitrenin Kullanım Alanları
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Palette className="w-8 h-8 text-green-700" />
                </div>
                <h3 className="heading-3 mb-3 text-green-900">Ebru Sanatı</h3>
                <p className="text-gray-600">
                  Ebru teknesindeki suyun kıvamını artırarak boyaların su
                  üzerinde yüzmesini sağlar ve sanatsal desenler oluşturulmasına
                  yardımcı olur.
                </p>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FlaskConical className="w-8 h-8 text-green-700" />
                </div>
                <h3 className="heading-3 mb-3 text-green-900">Gıda Sektörü</h3>
                <p className="text-gray-600">
                  Dondurma, şekerleme ve diğer gıda ürünlerinde doğal kıvam
                  artırıcı olarak kullanılır.
                </p>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Brush className="w-8 h-8 text-green-700" />
                </div>
                <h3 className="heading-3 mb-3 text-green-900">Kozmetik</h3>
                <p className="text-gray-600">
                  Krem, losyon ve diğer kozmetik ürünlerde stabilizatör olarak
                  kullanılır.
                </p>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Leaf className="w-8 h-8 text-green-700" />
                </div>
                <h3 className="heading-3 mb-3 text-green-900">İlaç Sektörü</h3>
                <p className="text-gray-600">
                  Tablet ve kapsül üretiminde bağlayıcı madde olarak kullanılır.
                </p>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="w-8 h-8 text-green-700" />
                </div>
                <h3 className="heading-3 mb-3 text-green-900">Tekstil</h3>
                <p className="text-gray-600">
                  Kumaş boyama ve baskı işlemlerinde yardımcı madde olarak
                  kullanılır.
                </p>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Palette className="w-8 h-8 text-green-700" />
                </div>
                <h3 className="heading-3 mb-3 text-green-900">
                  Diğer Sanatlar
                </h3>
                <p className="text-gray-600">
                  Kağıt yapımı, seramik ve diğer el sanatlarında da kullanılır.
                </p>
              </div>
            </div>
          </div>

          {/* Properties Section */}
          <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-2xl p-8 mb-16">
            <h2 className="heading-2 mb-6 text-green-900">
              Kitrenin Özellikleri
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="heading-3 mb-4 text-green-800">
                  Fiziksel Özellikler
                </h3>
                <ul className="space-y-2 text-body">
                  <li className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                    <span>Doğal ve organik yapı</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                    <span>Yüksek viskozite</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                    <span>Su ile kolay çözünürlük</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                    <span>Stabil kıvam</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="heading-3 mb-4 text-green-800">
                  Kimyasal Özellikler
                </h3>
                <ul className="space-y-2 text-body">
                  <li className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                    <span>Polisakkarit yapısı</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                    <span>Asit ve bazlara dayanıklı</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                    <span>Isıya karşı stabil</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                    <span>Mikrobiyolojik olarak güvenli</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Quality Section */}
          <div className="text-center bg-white rounded-2xl shadow-xl p-8">
            <h2 className="heading-2 mb-6 text-green-900">
              Kaliteli Kitre Nasıl Seçilir?
            </h2>
            <p className="text-lg text-gray-700 mb-8 max-w-3xl mx-auto">
              Kitre seçerken dikkat edilmesi gereken en önemli faktör, ürünün
              doğal ve saf olmasıdır. Sabri Güzel Salep ve Kitre Ticarethanesi
              olarak, en kaliteli kitre ürünlerini sizlere sunuyoruz.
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
                href="/"
                className="btn-secondary inline-flex items-center space-x-2"
              >
                <span>Ana Sayfa</span>
                <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

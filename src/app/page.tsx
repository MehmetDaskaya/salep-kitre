import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import ImageGallery from "@/components/image-gallery";

export const metadata: Metadata = {
  title: "Ana Sayfa",
  description:
    "Türkiye&apos;nin en kaliteli salep ve kitre ürünleri için güvenilir adresiniz. Geleneksel yöntemlerle üretilen doğal ürünlerimizle hizmetinizdeyiz.",
  keywords: [
    "salep",
    "kitre",
    "türk mutfağı",
    "doğal ürünler",
    "geleneksel yöntemler",
    "ebru sanatı",
    "dondurma",
  ],
  openGraph: {
    title: "Sabri Güzel Salep ve Kitre Ticarethanesi",
    description:
      "Türkiye&apos;nin en kaliteli salep ve kitre ürünleri için güvenilir adresiniz.",
  },
};

export default function Home() {
  const salepImages = [
    "/images/gallery/salep-1.png",
    "/images/gallery/salep-2.png",
    "/images/gallery/salep-3.png",
    "/images/gallery/salep-4.png",
    "/images/gallery/salep-5.png",
  ];

  const kitreImages = [
    "/images/gallery/kitre-1.png",
    "/images/gallery/kitre-2.png",
    "/images/gallery/kitre-3.png",
    "/images/gallery/kitre-4.png",
    "/images/gallery/kitre-5.png",
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-amber-50 to-amber-100 section-padding">
        <div className="container text-center">
          <h1 className="heading-1 mb-6">
            Sabri Güzel Salep ve Kitre Ticarethanesi
          </h1>
          <p className="text-lg md:text-xl text-amber-800 max-w-4xl mx-auto mb-8 text-body">
            Türkiye&apos;nin en kaliteli salep ve kitre ürünleri için güvenilir
            adresiniz. Geleneksel yöntemlerle üretilen doğal ürünlerimizle
            hizmetinizdeyiz.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
            <Link href="/iletisim" className="btn-primary">
              İletişime Geçin
            </Link>
            <Link href="#salep" className="btn-secondary">
              Ürünlerimiz Hakkında
            </Link>
          </div>
          <div className="relative max-w-4xl mx-auto">
            <Image
              src="/images/hero.png"
              alt="Sabri Güzel Salep ve Kitre ürünleri - Geleneksel Türk mutfağının vazgeçilmez lezzetleri"
              width={800}
              height={600}
              className="w-full h-auto rounded-2xl shadow-2xl"
              priority
            />
          </div>
        </div>
      </section>

      {/* Salep Section */}
      <section id="salep" className="section-padding">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-2 mb-6">Salep Nedir?</h2>
              <div className="space-y-4 text-body">
                <p>
                  Salep, Orchidaceae familyasına ait orkide türlerinin
                  yumrularından elde edilen bir üründür. Anadolu&apos;nun dağlık
                  bölgelerinde yetişen bu bitkinin yumruları kurutulup
                  öğütülerek toz haline getirilir.
                </p>
                <p>
                  Geleneksel Türk mutfağının vazgeçilmez içeceklerinden olan
                  salep, özellikle kış aylarında sıcak olarak tüketilir. Ayrıca
                  dondurma yapımında da kullanılan salep, dondurmanın kıvamını
                  ve aromasını zenginleştirir.
                </p>
              </div>

              <div className="mt-8">
                <h3 className="heading-3 mb-4">Salebin Sağlık Faydaları</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-body">
                  <li className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-amber-600 rounded-full"></span>
                    <span>Sindirim sistemini düzenler</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-amber-600 rounded-full"></span>
                    <span>Bağışıklık sistemini güçlendirir</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-amber-600 rounded-full"></span>
                    <span>Soğuk algınlığı ve öksürüğe iyi gelir</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-amber-600 rounded-full"></span>
                    <span>Enerji verir</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-amber-600 rounded-full"></span>
                    <span>Metabolizmayı hızlandırır</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8">
                <Link
                  href="/salep-tarifi"
                  className="inline-flex items-center text-amber-700 font-semibold hover:text-amber-800 transition-colors duration-200 group"
                >
                  Salep Tarifi İçin Tıklayın
                  <span className="ml-2 group-hover:translate-x-1 transition-transform duration-200">
                    →
                  </span>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/salep-main.png"
                  alt="Kaliteli salep ürünleri - Geleneksel yöntemlerle üretilen doğal salep"
                  width={800}
                  height={600}
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Salep Gallery */}
      <section className="bg-gradient-to-br from-amber-50 to-amber-100 section-padding">
        <div className="container">
          <h2 className="heading-2 mb-12 text-center">Salep Ürünlerimiz</h2>
          <ImageGallery images={salepImages} category="Salep Ürünleri" />
        </div>
      </section>

      {/* Kitre Section */}
      <section className="section-padding">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/kitre-main.png"
                  alt="Kaliteli kitre ürünleri - Ebru sanatı için özel kitre zamkı"
                  width={800}
                  height={600}
                  className="w-full h-auto"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="heading-2 mb-6">Kitre Nedir?</h2>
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

              <div className="mt-8">
                <Link
                  href="/kitre"
                  className="inline-flex items-center text-amber-700 font-semibold hover:text-amber-800 transition-colors duration-200 group"
                >
                  Kitre Hakkında Daha Fazla Bilgi
                  <span className="ml-2 group-hover:translate-x-1 transition-transform duration-200">
                    →
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Kitre Gallery */}
      <section className="bg-gradient-to-br from-amber-50 to-amber-100 section-padding">
        <div className="container">
          <h2 className="heading-2 mb-12 text-center">Kitre Ürünlerimiz</h2>
          <ImageGallery images={kitreImages} category="Kitre Ürünleri" />
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-gradient-to-br from-amber-700 to-amber-800 text-white section-padding">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Bizimle İletişime Geçin
          </h2>
          <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8 opacity-90">
            Ürünlerimiz hakkında daha fazla bilgi almak veya sipariş vermek için
            bizimle iletişime geçebilirsiniz.
          </p>
          <Link
            href="/iletisim"
            className="btn-primary bg-white text-amber-700 hover:bg-amber-100"
          >
            İletişim Bilgileri
          </Link>
        </div>
      </section>
    </>
  );
}

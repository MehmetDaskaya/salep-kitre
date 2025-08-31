import { Metadata } from "next";
import ContactForm from "@/components/contact-form";

export const metadata: Metadata = {
  title: "İletişim",
  description:
    "Sabri Güzel Salep ve Kitre Ticarethanesi ile iletişime geçin. Ürünlerimiz hakkında bilgi alın, sipariş verin veya sorularınızı sorun.",
  keywords: [
    "iletişim",
    "sipariş",
    "salep",
    "kitre",
    "bilgi",
    "adres",
    "telefon",
  ],
  openGraph: {
    title: "İletişim - Sabri Güzel Salep ve Kitre",
    description:
      "Bizimle iletişime geçin. Ürünlerimiz hakkında bilgi alın ve sipariş verin.",
  },
};

export default function IletisimPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-amber-50 to-amber-100 py-16 md:py-20">
        <div className="container text-center">
          <h1 className="heading-1 mb-6">İletişim</h1>
          <p className="text-lg md:text-xl text-amber-800 max-w-3xl mx-auto text-body">
            Ürünlerimiz hakkında bilgi almak, sipariş vermek veya herhangi bir
            sorunuz için bizimle iletişime geçebilirsiniz.
          </p>
        </div>
      </section>

      {/* İletişim Form Section */}
      <section className="py-16 md:py-20">
        <div className="container">
          <ContactForm />
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <h2 className="heading-2 mb-8 text-center">Konum</h2>
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="aspect-video">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d10100.000000000000!2d30.290000000000000!3d37.460000000000000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14c3b3b3b3b3b3b%3A0x3b3b3b3b3b3b3b3b!2sBucak%2C%20Burdur%2C%20Turkey!5e0!3m2!1str!2str!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Burdur Bucak Konumu"
                className="w-full h-full"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

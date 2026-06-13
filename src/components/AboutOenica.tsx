import { Leaf } from 'lucide-react';

const AboutOenica = () => {
  return (
    <section id="hakkimizda" className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden">
              <img
                src="https://cdn.myikas.com/images/theme-images/82c271cc-6951-46fa-a997-9cddeab96157/image_1080.webp"
                alt="Oenica - Doğadan Gelen Güç"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 bg-oenica-green text-white px-8 py-4 rounded-2xl shadow-lg flex items-center gap-3">
              <Leaf size={24} />
              <div>
                <p className="font-serif text-lg">%100</p>
                <p className="text-xs">Doğal</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6">
            <div>
              <p className="text-sm font-medium text-oenica-brown tracking-wider uppercase mb-2">
                MARKA HİKAYEMİZ
              </p>
              <h2 className="font-serif text-3xl md:text-4xl text-oenica-black leading-tight">
                Oenica – Doğadan Gelen Güç
              </h2>
            </div>

            <p className="text-base md:text-lg text-oenica-brown-dark/70 leading-relaxed">
              Oenica, doğanın en saf özlerini saç bakımına taşıyan premium bir marka
              olarak doğdu. Tek ürünümüz Oenica Saç Bakım Yağı, zengin içerikleri
              sayesinde saç köklerini derinlemesine besler, güçlendirir ve doğal
              ışıltısını ortaya çıkarır.
            </p>

            <p className="text-base text-oenica-brown-dark/70 leading-relaxed">
              Eksozom teknolojisinden ilham alan bakım anlayışıyla geliştirilen
              formülümüz, doğal içeriklerle saçlara dengeli ve güvenilir bir bakım
              sunmayı hedefler.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-6">
              <div>
                <p className="text-3xl font-serif text-oenica-brown-dark">17</p>
                <p className="text-sm text-oenica-brown">Doğal İçerik</p>
              </div>
              <div>
                <p className="text-3xl font-serif text-oenica-brown-dark">127+</p>
                <p className="text-sm text-oenica-brown">Mutlu Müşteri</p>
              </div>
              <div>
                <p className="text-3xl font-serif text-oenica-brown-dark">100%</p>
                <p className="text-sm text-oenica-brown">Vegan</p>
              </div>
            </div>

            <a href="#urun" className="inline-block btn-primary mt-4">
              Ürünümüzü İncele
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutOenica;

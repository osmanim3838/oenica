import { Sparkles, Shield, Droplets, Palette, Heart, Leaf } from 'lucide-react';

const features = [
  {
    icon: Sparkles,
    title: 'Besleyici Formül',
    description: 'Saç köklerini derinlemesine besler ve güçlendirir.',
  },
  {
    icon: Droplets,
    title: 'Nem Dengeleyici',
    description: 'Saçın nem dengesini koruyarak parlaklık kazandırır.',
  },
  {
    icon: Shield,
    title: 'Onarıcı Etki',
    description: 'Hasar görmüş saç tellerini onarır ve korur.',
  },
  {
    icon: Palette,
    title: 'Doğal Parlaklık',
    description: 'Kimyasal olmadan doğal ışıltı sağlar.',
  },
  {
    icon: Heart,
    title: 'Gentile Care',
    description: 'Hassas saç derisi için uygundur.',
  },
  {
    icon: Leaf,
    title: 'Doğal İçerik',
    description: '17 farklı doğal yağ ve ekstre içerir.',
  },
];

const ProductFeatures = () => {
  return (
    <section id="urun" className="section-padding bg-oenica-beige">
      <div className="container-custom">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-serif text-3xl md:text-4xl text-oenica-black mb-4">
            ÜRÜN ÖZELLİKLERİ
          </h2>
          <p className="text-oenica-brown-dark/70 max-w-2xl mx-auto">
            Oenica Saç Bakım Yağı, saçınızın ihtiyaç duyduğu her şeyi doğal içeriğiyle sunar.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white/50 backdrop-blur-sm rounded-2xl p-6 md:p-8 group hover:bg-white transition-all duration-300 hover:shadow-lg"
            >
              <div className="w-14 h-14 rounded-xl bg-oenica-cream flex items-center justify-center mb-4 group-hover:bg-oenica-brown group-hover:text-white transition-all duration-300">
                <feature.icon size={28} className="text-oenica-brown group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-serif text-xl text-oenica-black mb-2">{feature.title}</h3>
              <p className="text-oenica-brown-dark/70 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductFeatures;

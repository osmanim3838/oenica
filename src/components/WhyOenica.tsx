import { Leaf, Sparkles, Sun, Droplets, Check } from 'lucide-react';

const benefits = [
  {
    icon: Leaf,
    title: 'Doğal İçerikler',
    description: 'Kimyasal katkı maddeleri içermez. Saçlara yalnızca doğal ve bitkisel bakım sunar.',
  },
  {
    icon: Sparkles,
    title: 'Zengin Besleyici Formül',
    description: 'Saç köklerini derinlemesine besler, güçlendirir ve kırılmaları azaltır.',
  },
  {
    icon: Sun,
    title: 'Parlak & Sağlıklı Görünüm',
    description: 'Düzenli kullanımda saçlara doğal parlaklık ve canlılık kazandırır.',
  },
  {
    icon: Droplets,
    title: 'Nemlendirici Etki',
    description: 'Saç tellerinin nem dengesini koruyarak yumuşaklık sağlar.',
  },
];

const ingredients = [
  'Tatlı badem yağı',
  'Zeytinyağı',
  'Susam yağı',
  'Isırgan otu yaprağı ekstresi',
  'Sinameki yaprağı ekstresi',
  'Papaya çekirdeği yağı',
  'Biberiye yağı',
  'Yeşil çay tohumu yağı',
  'Civanperçemi yağı',
  'Lavanta yağı',
  'Dulavratotu tohumu yağı',
  'Buğday tohumu yağı',
  'Ceviz yağı',
  'Fındık yağı',
  'Üzüm çekirdeği yağı',
  'E vitamini',
];

const WhyOenica = () => {
  return (
    <section id="icerik" className="section-padding bg-oenica-beige">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-serif text-3xl md:text-4xl text-oenica-black mb-4">
            Neden Oenica Saç Bakım Yağı?
          </h2>
          <p className="text-oenica-brown-dark/70 max-w-3xl mx-auto leading-relaxed">
            Oenica Saç Bakım Yağı, saç bakımında karmaşık rutinler yerine sade ama
            etkili bir yaklaşım sunmak için geliştirildi. Eksozom teknolojisinden
            ilham alan bakım anlayışıyla formüle edilen özel yapısı, saç köklerinin
            ve saç tellerinin ihtiyaç duyduğu bakımı hedefler.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 md:p-8 hover:bg-white transition-all duration-300 hover:shadow-lg group"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-oenica-cream flex items-center justify-center flex-shrink-0 group-hover:bg-oenica-brown transition-colors">
                  <benefit.icon
                    size={24}
                    className="text-oenica-brown group-hover:text-white transition-colors"
                  />
                </div>
                <div>
                  <h3 className="font-serif text-xl text-oenica-black mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-oenica-brown-dark/70 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Ingredients Section */}
        <div className="bg-white rounded-3xl p-6 md:p-10 shadow-sm">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-serif text-2xl md:text-3xl text-oenica-black mb-4">
                İçerik
              </h3>
              <p className="text-oenica-brown-dark/70 mb-6">
                17 farklı doğal yağ ve ekstre içeren özel formülümüz, saçlarınızın
                ihtiyaç duyduğu tüm besinleri doğal yollardan karşılar.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ingredients.map((ingredient, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 text-sm text-oenica-brown-dark"
                  >
                    <Check size={16} className="text-oenica-green flex-shrink-0" />
                    <span>{ingredient}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Product Image */}
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-oenica-cream to-oenica-beige">
                <img
                  src="https://cdn.myikas.com/images/120a3543-6710-4ae6-8be0-1bbd5918fb31/94cc4f07-656b-4bc7-9048-15a298df4911/3840/gemini-generated-image-ij4qrhij4qrhij4q-1.webp"
                  alt="Oenica Saç Bakım Yağı İçerik"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Badge */}
              <div className="absolute -bottom-4 -right-4 bg-oenica-green text-white px-6 py-3 rounded-xl shadow-lg">
                <p className="text-sm font-medium">17 Doğal İçerik</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyOenica;

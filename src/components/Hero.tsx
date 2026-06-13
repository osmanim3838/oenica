import { useState } from 'react';
import { Star, Minus, Plus, Heart, Share2 } from 'lucide-react';

const Hero = () => {
  const [quantity, setQuantity] = useState(1);
  const [isLiked, setIsLiked] = useState(false);

  const incrementQuantity = () => setQuantity((prev) => prev + 1);
  const decrementQuantity = () => setQuantity((prev) => Math.max(1, prev - 1));

  return (
    <section className="section-padding bg-oenica-cream pt-28 md:pt-36">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Product Image */}
          <div className="relative group">
            <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-oenica-beige to-oenica-cream">
              <img
                src="https://cdn.myikas.com/images/120a3543-6710-4ae6-8be0-1bbd5918fb31/94cc4f07-656b-4bc7-9048-15a298df4911/3840/gemini-generated-image-ij4qrhij4qrhij4q-1.webp"
                alt="Oenica Besleyici & Onarıcı Saç Bakım Yağı 100 ML"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            {/* Floating actions */}
            <div className="absolute top-4 right-4 flex flex-col gap-3">
              <button
                onClick={() => setIsLiked(!isLiked)}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isLiked
                    ? 'bg-oenica-brown text-white'
                    : 'bg-white/90 text-oenica-black hover:bg-oenica-brown hover:text-white'
                }`}
              >
                <Heart size={20} fill={isLiked ? 'currentColor' : 'none'} />
              </button>
              <button className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center text-oenica-black hover:bg-oenica-brown hover:text-white transition-all duration-300">
                <Share2 size={20} />
              </button>
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <p className="text-oenica-brown text-sm font-medium tracking-wider uppercase mb-2">
                Eksozom Teknolojisi
              </p>
              <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-oenica-black leading-tight">
                Oenica Besleyici & Onarıcı Saç Bakım Yağı
              </h1>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="text-oenica-gold fill-oenica-gold"
                  />
                ))}
              </div>
              <span className="text-sm text-oenica-brown">(127 Değerlendirme)</span>
            </div>

            {/* Description */}
            <p className="text-base md:text-lg text-oenica-brown-dark/80 leading-relaxed">
              Eksozom teknolojisinden ilham alan formülüyle saç köklerini besler,
              saçlara doğal güç ve parlaklık kazandırır.
            </p>

            {/* Price */}
            <div className="flex items-baseline gap-4">
              <span className="text-3xl md:text-4xl font-semibold text-oenica-brown-dark">
                ₺299,00
              </span>
              <span className="text-lg text-oenica-brown line-through">
                ₺349,00
              </span>
              <span className="text-sm font-medium text-white bg-oenica-green px-2 py-1 rounded">
                %14 İndirim
              </span>
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-oenica-black">Adet:</span>
              <div className="flex items-center border border-oenica-beige rounded-lg">
                <button
                  onClick={decrementQuantity}
                  className="w-10 h-10 flex items-center justify-center text-oenica-black hover:bg-oenica-cream transition-colors"
                  disabled={quantity <= 1}
                >
                  <Minus size={16} />
                </button>
                <span className="w-12 h-10 flex items-center justify-center font-medium text-oenica-black">
                  {quantity}
                </span>
                <button
                  onClick={incrementQuantity}
                  className="w-10 h-10 flex items-center justify-center text-oenica-black hover:bg-oenica-cream transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="btn-primary flex-1 text-center justify-center flex items-center gap-2">
                <span>Sepete Ekle</span>
              </button>
              <button className="btn-secondary flex-1 text-center justify-center">
                Hemen Al
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-oenica-beige">
              <div className="flex items-center gap-2 text-sm text-oenica-brown-dark">
                <div className="w-2 h-2 bg-oenica-green rounded-full" />
                <span>%100 Doğal İçerik</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-oenica-brown-dark">
                <div className="w-2 h-2 bg-oenica-green rounded-full" />
                <span>100 ML</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-oenica-brown-dark">
                <div className="w-2 h-2 bg-oenica-green rounded-full" />
                <span>Vegan</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-oenica-brown-dark">
                <div className="w-2 h-2 bg-oenica-green rounded-full" />
                <span>Ücretsiz Kargo</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

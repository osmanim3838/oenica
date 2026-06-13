import { useState } from 'react';
import { Truck, Gift, CreditCard, MessageCircle, Send, Instagram, Facebook } from 'lucide-react';

const benefits = [
  {
    icon: Truck,
    title: 'Ücretsiz Kargo',
    description: 'Kredi kartı veya Havale/EFT ile yapılan ödemelerde kargo ücretsizdir.',
  },
  {
    icon: Gift,
    title: 'Alışveriş Yaptıkça Kazan',
    description: 'Alışveriş yaptıkça kazanmaya devam et',
  },
  {
    icon: CreditCard,
    title: 'Havale İle Ödemede %3 İndirim',
    description: 'Havale ile yapacağın ödemelerde indirimi yakala',
  },
  {
    icon: MessageCircle,
    title: 'Canlı Destek',
    description: 'Sizlere destek olmak için her zaman buradayız',
  },
];

const footerLinks = {
  oenica: [
    { name: 'Hakkımızda', href: '#' },
    { name: 'Kariyer', href: '#' },
    { name: 'İletişim', href: '#iletisim' },
  ],
  hesabim: [
    { name: 'Siparişlerim', href: '#' },
    { name: 'Favorilerim', href: '#' },
    { name: 'Adreslerim', href: '#' },
  ],
  urunumuz: [
    { name: 'Oenica Saç Bakım Yağı', href: '#urun' },
    { name: 'İçerikler', href: '#icerik' },
    { name: 'Kullanım', href: '#kullanim' },
  ],
};

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter signup
    console.log('Newsletter signup:', email);
    setEmail('');
  };

  return (
    <>
      {/* Benefits Bar */}
      <section className="bg-oenica-brown-dark py-8">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-white/10 flex items-center justify-center">
                  <benefit.icon size={24} className="text-oenica-gold" />
                </div>
                <h4 className="text-white font-medium text-sm mb-1">
                  {benefit.title}
                </h4>
                <p className="text-white/60 text-xs leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Footer */}
      <footer className="bg-oenica-black text-white py-16">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10 md:gap-8">
            {/* Brand & Mission */}
            <div className="lg:col-span-2">
              <a href="#" className="inline-block mb-4">
                <span className="font-serif text-2xl font-semibold text-white tracking-wide">
                  OENICA
                </span>
              </a>
              <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-md">
                Oenica, doğanın en saf özlerini saç bakımına taşıyan premium bir
                marka olarak doğdu. Eksozom teknolojisinden ilham alan özel
                formülümüz, saç köklerini derinlemesine besler ve doğal
                ışıltısını ortaya çıkarır.
              </p>

              {/* Social Links */}
              <div className="flex items-center gap-4">
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-oenica-brown transition-colors"
                >
                  <Instagram size={18} />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-oenica-brown transition-colors"
                >
                  <Facebook size={18} />
                </a>
              </div>
            </div>

            {/* Oenica Links */}
            <div>
              <h4 className="font-serif text-lg mb-4 text-white">Oenica</h4>
              <ul className="space-y-3">
                {footerLinks.oenica.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-white/60 text-sm hover:text-white transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Hesabım Links */}
            <div>
              <h4 className="font-serif text-lg mb-4 text-white">Hesabım</h4>
              <ul className="space-y-3">
                {footerLinks.hesabim.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-white/60 text-sm hover:text-white transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Ürünümüz Links */}
            <div>
              <h4 className="font-serif text-lg mb-4 text-white">Ürünümüz</h4>
              <ul className="space-y-3">
                {footerLinks.urunumuz.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-white/60 text-sm hover:text-white transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter */}
          <div className="mt-12 pt-8 border-t border-white/10">
            <div className="max-w-xl mx-auto text-center">
              <h3 className="font-serif text-xl mb-2">Bültene Kaydol</h3>
              <p className="text-white/60 text-sm mb-6">
                Size Özel %10 İndirimden faydalanın!
              </p>

              <form onSubmit={handleSubmit} className="flex gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="E-posta adresiniz"
                  className="flex-1 px-5 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-oenica-gold transition-colors text-sm"
                  required
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-full bg-oenica-gold text-oenica-black font-medium hover:bg-oenica-gold/90 transition-colors flex items-center gap-2"
                >
                  <Send size={16} />
                  <span className="hidden sm:inline">Kaydol</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </footer>

      {/* Copyright */}
      <div className="bg-oenica-black/80 py-4">
        <div className="container-custom">
          <p className="text-center text-white/40 text-xs">
            © {new Date().getFullYear()} Oenica. Tüm hakları saklıdır.
          </p>
        </div>
      </div>
    </>
  );
};

export default Footer;

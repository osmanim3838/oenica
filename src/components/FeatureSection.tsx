import { ArrowRight } from 'lucide-react';

interface FeatureSectionProps {
  title: string;
  subtitle?: string;
  description: string;
  image: string;
  reversed?: boolean;
  ctaText?: string;
  ctaLink?: string;
}

const FeatureSection = ({
  title,
  subtitle,
  description,
  image,
  reversed = false,
  ctaText,
  ctaLink = '#',
}: FeatureSectionProps) => {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div
          className={`grid lg:grid-cols-2 gap-8 md:gap-16 items-center ${
            reversed ? 'lg:flex-row-reverse' : ''
          }`}
        >
          {/* Image */}
          <div
            className={`relative group ${reversed ? 'lg:order-2' : 'lg:order-1'}`}
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden">
              <img
                src={image}
                alt={title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            {/* Decorative element */}
            <div
              className={`absolute -bottom-6 ${
                reversed ? '-left-6' : '-right-6'
              } w-24 h-24 bg-oenica-beige rounded-xl -z-10`}
            />
          </div>

          {/* Content */}
          <div
            className={`space-y-6 ${reversed ? 'lg:order-1' : 'lg:order-2'} ${
              reversed ? 'lg:text-right' : ''
            }`}
          >
            {subtitle && (
              <p className="text-sm font-medium text-oenica-brown tracking-wider uppercase">
                {subtitle}
              </p>
            )}
            <h2 className="font-serif text-3xl md:text-4xl text-oenica-black leading-tight">
              {title}
            </h2>
            <p className="text-base md:text-lg text-oenica-brown-dark/70 leading-relaxed">
              {description}
            </p>

            {ctaText && (
              <a
                href={ctaLink}
                className="inline-flex items-center gap-2 text-oenica-brown font-medium hover:text-oenica-brown-dark transition-colors group"
              >
                <span>{ctaText}</span>
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

// Export multiple feature sections
export const FeatureSection1 = () => (
  <FeatureSection
    subtitle="BİLİM VE DOĞANIN BİRLEŞİMİ"
    title="Eksozom Teknolojisinden İlham Alan Saç Bakımı"
    description="Geliştirilen formül, saç köklerine hedefli bakım yaparak naturel büyümeyi destekler. Eksozom teknolojisinin ilham verici yaklaşımıyla saç tellerinin derinlemesine beslenmesini sağlar."
    image="https://cdn.myikas.com/images/theme-images/f5d0e85f-93e5-4474-a2ec-d3c4b0750403/image_3840.webp"
    ctaText="Daha Fazla Bilgi"
    ctaLink="#urun"
  />
);

export const FeatureSection2 = () => (
  <FeatureSection
    subtitle="DOĞAL GÜÇ"
    title="Bilimden İlham, Saçlarınız İçin Doğal Güç"
    description="Her damla, doğanın saf özlerini saçlarınıza taşır. Kimyasal katkı maddeleri içermeyen formülüyle saç derisine nazikçe nüfuz eder ve uzun süreli koruma sağlar."
    image="https://cdn.myikas.com/images/theme-images/cdeb16b8-6ada-4c39-97d2-bff5c3490cd2/image_3840.webp"
    reversed
    ctaText="İçerikleri İncele"
    ctaLink="#icerik"
  />
);

export const FeatureSection3 = () => (
  <FeatureSection
    subtitle="SADE VE ETKİLİ"
    title="Saç Bakımında Sade, Güçlü ve Etkili"
    description="Karmaşık rutinlere son verin. Tek ürün ile saçlarınızın ihtiyaç duyduğu tüm bakımı sağlayın. Günlük kullanıma uygun, hafif ve hızlı emilen yapısıyla pratik bakım sunar."
    image="https://cdn.myikas.com/images/theme-images/4dbc438f-e0dd-48b1-b628-5f680772f8f9/image_3840.webp"
    ctaText="Nasıl Kullanılır"
    ctaLink="#kullanim"
  />
);

const FeatureSections = () => {
  return (
    <>
      <FeatureSection1 />
      <FeatureSection2 />
      <FeatureSection3 />
    </>
  );
};

export default FeatureSections;

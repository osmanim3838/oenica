import { Leaf, Droplets, Sparkles, Shield, Palette, Heart } from 'lucide-react';

const badges = [
  {
    icon: Leaf,
    title: 'Vegan',
    image: 'https://cdn.myikas.com/images/theme-images/a77fbd22-5a6c-49d0-a367-61723eed46b2/image_3840.webp',
  },
  {
    icon: Droplets,
    title: 'Sülfat İçermez',
    image: 'https://cdn.myikas.com/images/theme-images/704e4dec-66f0-40bb-b601-15c87f5438d5/image_3840.webp',
  },
  {
    icon: Sparkles,
    title: 'Parfüm Ve Kimyasal İçermez',
    image: 'https://cdn.myikas.com/images/theme-images/639bd387-b6c1-4600-92fd-bd55f0d41c33/image_3840.webp',
  },
  {
    icon: Shield,
    title: 'Ftalat İçermez',
    image: 'https://cdn.myikas.com/images/theme-images/b4e24b80-643e-4b40-9251-7b3aa4996bbf/image_3840.webp',
  },
  {
    icon: Palette,
    title: 'Yapay Boya İçermez',
    image: 'https://cdn.myikas.com/images/theme-images/50c01041-e789-4fd5-8717-9bfa4b83eefe/image_3840.webp',
  },
  {
    icon: Heart,
    title: 'Hayvanlar Üzerinde Test Edilmemiştir',
    image: 'https://cdn.myikas.com/images/theme-images/08782580-fa01-4e38-a0d9-30f046ebde51/image_3840.webp',
  },
];

const ProductBadges = () => {
  // Duplicate badges for infinite scroll effect
  const allBadges = [...badges, ...badges];

  return (
    <div className="bg-oenica-cream py-8 overflow-hidden relative">
      <div className="animate-scroll-infinite flex gap-12 items-center whitespace-nowrap">
        {allBadges.map((badge, index) => (
          <div
            key={index}
            className="flex items-center gap-3 px-4 flex-shrink-0"
          >
            <div className="w-12 h-12 md:w-16 md:h-16 rounded-full overflow-hidden flex-shrink-0">
              <img
                src={badge.image}
                alt={badge.title}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-sm md:text-base font-medium text-oenica-black whitespace-nowrap">
              {badge.title}
            </span>
          </div>
        ))}
      </div>

      {/* Gradient overlays for smooth edges */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-oenica-cream to-transparent pointer-events-none z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-oenica-cream to-transparent pointer-events-none z-10" />
    </div>
  );
};

export default ProductBadges;

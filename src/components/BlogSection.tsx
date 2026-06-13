import { ArrowRight, Clock } from 'lucide-react';

const blogPosts = [
  {
    title: 'Saç Yağı Banyo Öncesi mi Sonrası mı Kullanılır? Bilimsel Cevap',
    image: 'https://cdn.myikas.com/images/120a3543-6710-4ae6-8be0-1bbd5918fb31/fcc38bd7-a583-4c88-bf10-9acc8089f7ef/image_3840.webp',
    excerpt: 'Saç yağı kullanımının en etkili zamanı hakkında bilimsel araştırmalar ve uzman görüşleri...',
    readTime: '5 dk',
    date: '15 Mayıs 2026',
    category: 'Kullanım',
  },
  {
    title: 'Saç Derisi Masajının Faydaları: Dolaşımı Arttırır, Saç Büyümesini Hızlandırır',
    image: 'https://cdn.myikas.com/images/120a3543-6710-4ae6-8be0-1bbd5918fb31/d07f056a-8caa-4c61-b1ce-9a19d97ee321/image_3840.webp',
    excerpt: 'Düzenli saç derisi masajının saç sağlığı üzerindeki olumlu etkileri ve nasıl uygulanmalı...',
    readTime: '7 dk',
    date: '10 Mayıs 2026',
    category: 'Bakım',
  },
  {
    title: 'Yıpranmış Saçları Onarmak: Doğal Protein ve Yağ Dengesi',
    image: 'https://cdn.myikas.com/images/120a3543-6710-4ae6-8be0-1bbd5918fb31/f5c89f0f-819d-4fc3-9493-34c8860cce8c/image_3840.webp',
    excerpt: 'Kimyasal işlemlerden etkilenen saçları onarmak için doğal çözümler ve protein-yağ dengesi...',
    readTime: '6 dk',
    date: '5 Mayıs 2026',
    category: 'Onarım',
  },
];

const BlogSection = () => {
  return (
    <section id="blog" className="section-padding bg-oenica-cream">
      <div className="container-custom">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl text-oenica-black mb-2">
              Oenica Blog
            </h2>
            <p className="text-oenica-brown-dark/70">
              Saç bakımı hakkında bilmeniz gereken her şey
            </p>
          </div>

          <a
            href="#"
            className="inline-flex items-center gap-2 text-oenica-brown font-medium hover:text-oenica-brown-dark transition-colors group mt-4 md:mt-0"
          >
            <span>Tüm Yazılar</span>
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform"
            />
          </a>
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {blogPosts.map((post, index) => (
            <article
              key={index}
              className="group bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              {/* Image */}
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Meta */}
                <div className="flex items-center gap-4 mb-4 text-xs text-oenica-brown">
                  <span className="px-3 py-1 bg-oenica-cream rounded-full">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-1">
                    <Clock size={14} />
                    <span>{post.readTime} okuma</span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-serif text-lg text-oenica-black mb-3 group-hover:text-oenica-brown transition-colors line-clamp-2">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-sm text-oenica-brown-dark/70 line-clamp-2 mb-4">
                  {post.excerpt}
                </p>

                {/* Read More */}
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-sm text-oenica-brown font-medium hover:text-oenica-brown-dark transition-colors group/link"
                >
                  <span>Devamını Oku</span>
                  <ArrowRight
                    size={14}
                    className="group-hover/link:translate-x-1 transition-transform"
                  />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;

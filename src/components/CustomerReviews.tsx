import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'E*** B******',
    rating: 5,
    comment: 'Saçlarımın görünümü inanılmaz değişti! Düzenli kullanıyorum ve çok memnunum.',
    date: '2 gün önce',
    verified: true,
    image: 'https://cdn.myikas.com/images/theme-images/d4c798ee-9eb8-437e-8270-0662b95dfeac/image_1080.webp',
  },
  {
    name: 'Z***** Y****',
    rating: 5,
    comment: 'Doğal içerikleri sayesinde saç derim hiç tahriş olmadı. Kesinlikle tavsiye ederim!',
    date: '1 hafta önce',
    verified: true,
  },
  {
    name: 'N** Ç*',
    rating: 4,
    comment: 'Kısa sürede etkisini gösterdi. Saçlarım daha parlak ve kuvvetli görünüyor.',
    date: '2 hafta önce',
    verified: true,
  },
  {
    name: 'İ*** A*',
    rating: 5,
    comment: 'Ekzema sorunum vardı, bu yağı kullanmaya başladımdan beri saç derim çok daha sağlıklı.',
    date: '3 hafta önce',
    verified: true,
    image: 'https://cdn.myikas.com/images/theme-images/233d66b3-9bdc-4a9c-b4de-56ec725a8425/image_1080.webp',
  },
  {
    name: 'B**** Y****',
    rating: 5,
    comment: 'En iyi saç bakım yağı! Kokusu çok hoş ve naturalk.',
    date: '1 ay önce',
    verified: true,
  },
];

const CustomerReviews = () => {
  return (
    <section className="section-padding bg-oenica-cream">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl text-oenica-black mb-4">
            Müşteri Değerlendirmeleri
          </h2>
          <div className="flex items-center justify-center gap-2">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} className="text-oenica-gold fill-oenica-gold" />
              ))}
            </div>
            <span className="text-oenica-brown text-sm">
              4.9 / 5 - 127 Değerlendirme
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 hover:shadow-lg transition-shadow duration-300"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-oenica-brown/20 flex items-center justify-center">
                    <span className="text-oenica-brown font-serif">
                      {review.name[0]}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-oenica-black text-sm">
                      {review.name}
                    </p>
                    <p className="text-xs text-oenica-brown-dark/60">{review.date}</p>
                  </div>
                </div>
                <Quote size={20} className="text-oenica-beige rotate-180" />
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={`${
                      i < review.rating
                        ? 'text-oenica-gold fill-oenica-gold'
                        : 'text-oenica-beige'
                    }`}
                  />
                ))}
                {review.verified && (
                  <span className="ml-2 text-xs text-oenica-green font-medium">
                    ✓ Doğrulandı
                  </span>
                )}
              </div>

              {/* Comment */}
              <p className="text-sm text-oenica-brown-dark/80 leading-relaxed mb-3">
                "{review.comment}"
              </p>

              {/* Image if exists */}
              {review.image && (
                <div className="mt-3">
                  <img
                    src={review.image}
                    alt="Müşteri fotoğrafı"
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <p className="text-3xl md:text-4xl font-serif text-oenica-brown-dark">127+</p>
            <p className="text-sm text-oenica-brown">Mutlu Müşteri</p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-serif text-oenica-brown-dark">4.9</p>
            <p className="text-sm text-oenica-brown">Ortalama Puan</p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-serif text-oenica-brown-dark">98%</p>
            <p className="text-sm text-oenica-brown">Memnuniyet</p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-serif text-oenica-brown-dark">100%</p>
            <p className="text-sm text-oenica-brown">Doğal İçerik</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomerReviews;

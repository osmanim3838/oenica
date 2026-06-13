import { Instagram } from 'lucide-react';

const userExperiences = [
  {
    image: 'https://cdn.myikas.com/images/theme-images/d4c798ee-9eb8-437e-8270-0662b95dfeac/image_1080.webp',
    username: '@sac_guzelligi',
  },
  {
    image: 'https://cdn.myikas.com/images/theme-images/233d66b3-9bdc-4a9c-b4de-56ec725a8425/image_1080.webp',
    username: '@dogal_bakim',
  },
  {
    image: 'https://cdn.myikas.com/images/theme-images/49605e3b-5274-4b9f-84c4-b52b06a493b6/image_3840.webp',
    username: '@yeniden_saglikli',
  },
];

const UserExperiences = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl text-oenica-black mb-4">
            Kullanıcı Deneyimleri
          </h2>
          <p className="text-oenica-brown-dark/70 max-w-2xl mx-auto">
            En özel anlarını ve ilham veren kareleri keşfet. Yolculuğumuza sen de şahit ol.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {userExperiences.map((experience, index) => (
            <div
              key={index}
              className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer"
            >
              <img
                src={experience.image}
                alt="Kullanıcı deneyimi"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-oenica-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-center text-white">
                  <Instagram size={28} className="mx-auto mb-2" />
                  <span className="text-sm font-medium">{experience.username}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-oenica-brown font-medium hover:text-oenica-brown-dark transition-colors group"
          >
            <Instagram size={20} />
            <span>@oenica</span>
            <span className="text-sm group-hover:underline">hesabını takip et</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default UserExperiences;

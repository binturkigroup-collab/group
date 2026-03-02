import banner from "@/../assets/banner.png";

const BannerSection = () => {
  return (
    <section className="w-full bg-white pt-16">
      <img
        src={banner}
        alt="Bin Turki Group - Inspiring Living, Unforgettable Journeys"
        className="w-full h-auto object-contain"
      />
    </section>
  );
};

export default BannerSection;

import bannerPicture from '../../Sources/img/banner-gym.jpg';

export const Banner = () => {
  return (
    <section className="w-full h-60 max-h md:h-96 overflow-hidden">
      <img className="w-full h-full object-cover" src={bannerPicture} alt="Banner del gimnasio" />
    </section>
  );
};

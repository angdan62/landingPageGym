import { useEffect, useState } from "react";

export const FacilityCarrousel = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const facilityImages = import.meta.glob(
    "../../sources/img/facilities/*.jpg",
    { eager: true, as: "url" }
  );

  const images = Object.values(facilityImages);

  const showNextImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const showPreviewImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      showNextImage();
    }, 10000); // Cambia la imagen cada 3 segundos

    return () => clearInterval(interval); // Limpia el intervalo al desmontar el componente
  }, [currentImageIndex]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-1 mt-4">
      <div className="bg-gray-200 h-100 rounded-md dark:bg-gray-700 flex items-center justify-center p-4">
        <img
          src={images[currentImageIndex]}
          alt="Instalaciones del gimnasio"
          className="w-full h-full object-contain rounded-md"
        />
      </div>
      <div className="flex justify-center py-2 gap-4">
        <button
          className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
          onClick={showPreviewImage}
        >
          Anterior
        </button>
        <button
          className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
          onClick={showNextImage}
        >
          Siguiente
        </button>
      </div>
    </div>
  );
};

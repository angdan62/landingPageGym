import { FacilityCarrousel } from "./FacilityCarrousel.jsx";

export const Services = () => {
  return (
    <section className="p-6 text-gray-700 font-mont rounded-md shadow-md my-8 mx-4 bg-gray-100 dark:bg-gray-800 dark:text-gray-300">
      <h2 className="text-2xl font-bold text-center my-8">
        Nuestras Instalaciones.
      </h2>
      <p className="max-w-4xl mx-auto text-justify px-4 mb-5">
        En Nexus Fit Studio, cada espacio fue diseñado con un solo objetivo: que
        entrenes mejor. Desde el momento en que entras, el ambiente transmite
        energía, enfoque y disciplina. No es solo un gimnasio, es un lugar donde
        el cuerpo se reta y la mente se fortalece.
      </p>
      <p className="max-w-4xl mx-auto text-justify px-4 mb-5">
        Contamos con áreas amplias y bien distribuidas que permiten entrenar con
        libertad y seguridad. El equipamiento de fuerza y peso libre está
        pensado tanto para quienes inician su camino como para quienes buscan
        llevar su rendimiento al siguiente nivel.
      </p>
      <div className="max-w-4xl mx-auto px-4 mb-5 ">
        <FacilityCarrousel />
      </div>
    </section>
  );
};

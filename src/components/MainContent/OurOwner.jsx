import founderImage from "../../Sources/img/owner.jpg";

export const OurOwner = () => {
    return (
              <section className="p-6 text-gray-700 font-mont rounded-md shadow-md my-8 mx-4 bg-gray-100 dark:bg-gray-800 dark:text-gray-300">
                <h2 className="text-2xl font-bold text-center my-8">
                  Nuestro Fundador
                </h2>
                <p className="max-w-4xl mx-auto text-justify px-4 mb-5">
                  Alejandro Cruz, Fundador & Head Coach es entrenador certificado con
                  más de 10 años de experiencia en entrenamiento funcional, fuerza y
                  recomposición corporal. Su pasión por el fitness y el bienestar lo
                  llevó a crear Nexus Fit Studio, un gimnasio que refleja su filosofía
                  de entrenamiento centrada en el individuo.
                </p>
                <p className="max-w-4xl mx-auto text-justify px-4 mb-3">
                  Su filosofía se basa en tres pilares fundamentales:
                </p>
                <ul className="max-w-4xl mx-auto list-disc list-inside px-4 mb-8">
                  <li>Entrenamiento Personalizado</li>
                  <li>Bienestar Integral</li>
                  <li>Comunidad y Apoyo</li>
                </ul>
                <p className="max-w-4xl mx-auto text-justify px-4">
                  Bajo su liderazgo, Nexus Fit Studio se ha convertido en un referente
                  para aquellos que buscan un cambio real y sostenible en su vida.
                </p>
                <img
                  src={founderImage}
                  alt="Fundador del gimnasio"
                  className="max-w object-fit mx-auto my-8 px-4 rounded-lg shadow-lg md:w-1/2"
                />
                <p className="max-w-4xl mx-auto text-center px-4 italic font-bold pb-8">
                  "Aquí no se persiguen cuerpos perfectos, sino personas fuertes, disciplinadas y conscientes."
                </p>
              </section>
    );
};
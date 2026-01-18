import { Banner } from "./Banner.jsx";
import { AboutUs } from "./AboutUs.jsx";
import { OurOwner } from "./OurOwner.jsx";
import { Services } from "./Services.jsx";
import { Opinions } from "./Opinions.jsx";
import { ContactUs } from "./ContactUs.jsx";

export const MainContent = () => {
  return (
    <main className="flex-grow bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100">
      {/* CONTENIDO DEL BANNER PRINCIPAL */}
      <Banner />

      {/* CONTENIDO PRINCIPAL DE LA PÁGINA */}
      <AboutUs />

      {/* CONTENIDO ACERCA DE NUESTRO FUNDADOR */}
      <OurOwner />

      {/* SECCION SOBRE INSTALACIONES Y SERVICIOS */}

    <Services />

      {/* COMENTARIOS DE LOS CLIENTES */}
    <Opinions />

      {/* SECCION DE CONTACTO */}

    <ContactUs />

    </main>
  );
};

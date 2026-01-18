export const ContactUs = () => {
  return (
    <section className="p-6 text-gray-700 font-mont rounded-md shadow-md mt-8 mx-4  bg-gray-100 dark:bg-gray-800 dark:text-gray-300">
      <h2 className="text-2xl font-bold text-center my-8">Contáctanos</h2>
      <p className="max-w-4xl mx-auto text-justify px-4 mb-5">
        ¿Listo para transformar tu vida? Ponte en contacto con nosotros hoy
        mismo y descubre cómo Nexus Fit Studio puede ayudarte a alcanzar tus
        objetivos de fitness y bienestar.
      </p>
      <div>
        <form className="max-w-4xl mx-auto px-4 pb-8">
          <div className="mb-4">
            <label
              className="block text-gray-700 dark:text-gray-300 mb-2"
              htmlFor="name"
            >
              Nombre:
            </label>
            <input
              className="w-full px-3 py-2 border rounded-lg"
              type="text"
              id="name"
              name="name"
              required
            />
          </div>
          <div className="mb-4">
            <label
              className="block text-gray-700 dark:text-gray-300 mb-2"
              htmlFor="email"
            >
              Correo Electrónico:
            </label>
            <input
              className="w-full px-3 py-2 border rounded-lg"
              type="email"
              id="email"
              name="email"
              required
            />
          </div>
          <div className="mb-4">
            <label
              className="block text-gray-700 dark:text-gray-300 mb-2"
              htmlFor="message"
            >
              Mensaje:
            </label>
            <textarea
              className="w-full px-3 py-2 border rounded-lg"
              id="message"
              name="message"
              rows="4"
              required
            ></textarea>
          </div>
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            type="submit"
          >
            Enviar
          </button>
        </form>
      </div>
    </section>
  );
};

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-full"></div>
              <span className="text-xl font-bold text-gray-900">Premium Car Wash</span>
            </div>
            <div className="hidden md:flex gap-8">
              <a href="#servicios" className="text-gray-700 hover:text-blue-600 transition">Servicios</a>
              <a href="#precios" className="text-gray-700 hover:text-blue-600 transition">Precios</a>
              <a href="#galeria" className="text-gray-700 hover:text-blue-600 transition">Galería</a>
              <a href="#contacto" className="text-gray-700 hover:text-blue-600 transition">Contacto</a>
            </div>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition">
              Reservar
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1601362840469-51e4d8d58785?w=1600&h=900&fit=crop" 
            alt="Car wash hero"
            className="w-full h-full object-cover brightness-50"
          />
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Tu Auto Merece lo Mejor
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
            Servicio profesional de lavado y detallado de vehículos. Resultados impecables garantizados.
          </p>
          <button className="bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-700 transition transform hover:scale-105">
            Agenda tu Cita Ahora
          </button>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Nuestros Servicios</h2>
            <p className="text-xl text-gray-600">Soluciones completas para el cuidado de tu vehículo</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition">
              <img 
                src="https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=600&h=400&fit=crop" 
                alt="Lavado básico"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Lavado Básico</h3>
                <p className="text-gray-600 mb-4">
                  Lavado exterior completo, aspirado interior, limpieza de ventanas y neumáticos.
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600">✓</span> Lavado exterior
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600">✓</span> Aspirado interior
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600">✓</span> Limpieza de cristales
                  </li>
                </ul>
              </div>
            </div>

            {/* Service 2 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition">
              <img 
                src="https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=600&h=400&fit=crop" 
                alt="Lavado premium"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Lavado Premium</h3>
                <p className="text-gray-600 mb-4">
                  Servicio completo con encerado, pulido de carrocería y tratamiento de interiores.
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600">✓</span> Todo del básico
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600">✓</span> Encerado y pulido
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600">✓</span> Limpieza profunda
                  </li>
                </ul>
              </div>
            </div>

            {/* Service 3 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition">
              <img 
                src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=600&h=400&fit=crop" 
                alt="Detallado completo"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Detallado Completo</h3>
                <p className="text-gray-600 mb-4">
                  Restauración completa del vehículo. Tratamiento profesional interior y exterior.
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600">✓</span> Corrección de pintura
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600">✓</span> Protección cerámica
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600">✓</span> Detallado de motor
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="precios" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Planes y Precios</h2>
            <p className="text-xl text-gray-600">Elige el plan perfecto para tu vehículo</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Basic Plan */}
            <div className="border-2 border-gray-200 rounded-xl p-8 hover:border-blue-600 transition">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Básico</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-blue-600">$25</span>
                <span className="text-gray-600">/servicio</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-gray-700">
                  <span className="text-blue-600">✓</span> Lavado exterior
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <span className="text-blue-600">✓</span> Aspirado interior
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <span className="text-blue-600">✓</span> Limpieza ventanas
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <span className="text-blue-600">✓</span> Limpieza neumáticos
                </li>
              </ul>
              <button className="w-full py-3 border-2 border-blue-600 text-blue-600 rounded-full font-semibold hover:bg-blue-600 hover:text-white transition">
                Seleccionar
              </button>
            </div>

            {/* Premium Plan */}
            <div className="border-2 border-blue-600 rounded-xl p-8 relative bg-blue-50">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                Más Popular
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Premium</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-blue-600">$50</span>
                <span className="text-gray-600">/servicio</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-gray-700">
                  <span className="text-blue-600">✓</span> Todo del básico
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <span className="text-blue-600">✓</span> Encerado completo
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <span className="text-blue-600">✓</span> Pulido de carrocería
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <span className="text-blue-600">✓</span> Limpieza profunda interior
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <span className="text-blue-600">✓</span> Aromatización
                </li>
              </ul>
              <button className="w-full py-3 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition">
                Seleccionar
              </button>
            </div>

            {/* Deluxe Plan */}
            <div className="border-2 border-gray-200 rounded-xl p-8 hover:border-blue-600 transition">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Deluxe</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-blue-600">$120</span>
                <span className="text-gray-600">/servicio</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-gray-700">
                  <span className="text-blue-600">✓</span> Todo del premium
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <span className="text-blue-600">✓</span> Corrección de pintura
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <span className="text-blue-600">✓</span> Protección cerámica
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <span className="text-blue-600">✓</span> Detallado motor
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <span className="text-blue-600">✓</span> Restauración faros
                </li>
              </ul>
              <button className="w-full py-3 border-2 border-blue-600 text-blue-600 rounded-full font-semibold hover:bg-blue-600 hover:text-white transition">
                Seleccionar
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="galeria" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Galería de Resultados</h2>
            <p className="text-xl text-gray-600">Mira la transformación de nuestros clientes</p>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <img 
              src="https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=600&h=400&fit=crop" 
              alt="Gallery 1"
              className="w-full h-64 object-cover rounded-lg hover:scale-105 transition"
            />
            <img 
              src="https://images.unsplash.com/photo-1632823469850-2752f1af4109?w=600&h=400&fit=crop" 
              alt="Gallery 2"
              className="w-full h-64 object-cover rounded-lg hover:scale-105 transition"
            />
            <img 
              src="https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=600&h=400&fit=crop" 
              alt="Gallery 3"
              className="w-full h-64 object-cover rounded-lg hover:scale-105 transition"
            />
            <img 
              src="https://images.unsplash.com/photo-1601362840469-51e4d8d58785?w=600&h=400&fit=crop" 
              alt="Gallery 4"
              className="w-full h-64 object-cover rounded-lg hover:scale-105 transition"
            />
            <img 
              src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=600&h=400&fit=crop" 
              alt="Gallery 5"
              className="w-full h-64 object-cover rounded-lg hover:scale-105 transition"
            />
            <img 
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop" 
              alt="Gallery 6"
              className="w-full h-64 object-cover rounded-lg hover:scale-105 transition"
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Contáctanos</h2>
              <p className="text-xl text-gray-600 mb-8">
                Estamos aquí para cuidar tu vehículo. Agenda tu cita o visítanos.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-600 text-xl">📍</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Dirección</h3>
                    <p className="text-gray-600">Av. Principal 123, Ciudad</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-600 text-xl">📞</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Teléfono</h3>
                    <p className="text-gray-600">+1 (555) 123-4567</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-600 text-xl">⏰</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Horario</h3>
                    <p className="text-gray-600">Lunes - Sábado: 8:00 AM - 6:00 PM</p>
                    <p className="text-gray-600">Domingo: 9:00 AM - 2:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Agenda tu Cita</h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nombre</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    placeholder="Tu nombre completo"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Teléfono</label>
                  <input 
                    type="tel" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    placeholder="Tu número de teléfono"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Servicio</label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
                    <option>Lavado Básico</option>
                    <option>Lavado Premium</option>
                    <option>Detallado Completo</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Fecha preferida</label>
                  <input 
                    type="date" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  Enviar Solicitud
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-full"></div>
                <span className="text-xl font-bold">Premium Car Wash</span>
              </div>
              <p className="text-gray-400">
                El mejor servicio de lavado y detallado de vehículos. Tu auto merece lo mejor.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Enlaces Rápidos</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#servicios" className="hover:text-white transition">Servicios</a></li>
                <li><a href="#precios" className="hover:text-white transition">Precios</a></li>
                <li><a href="#galeria" className="hover:text-white transition">Galería</a></li>
                <li><a href="#contacto" className="hover:text-white transition">Contacto</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Síguenos</h4>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition">
                  <span>f</span>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition">
                  <span>in</span>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition">
                  <span>ig</span>
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Premium Car Wash. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Navigation */}
      <nav className="bg-white shadow-sm dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold text-blue-600">Incyte Uganda</h1>
              </div>
              <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                <Link href="#services" className="text-gray-900 hover:text-blue-600 px-3 py-2 text-sm font-medium">
                  Services
                </Link>
                <Link href="#portfolio" className="text-gray-900 hover:text-blue-600 px-3 py-2 text-sm font-medium">
                  Portfolio
                </Link>
                <Link href="#about" className="text-gray-900 hover:text-blue-600 px-3 py-2 text-sm font-medium">
                  About
                </Link>
                <Link href="#contact" className="text-gray-900 hover:text-blue-600 px-3 py-2 text-sm font-medium">
                  Contact
                </Link>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/login" className="text-gray-900 hover:text-blue-600 px-3 py-2 text-sm font-medium">
                Login
              </Link>
              <Link href="/dashboard" className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700">
                Dashboard
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="relative z-10 pb-8 bg-transparent sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
            <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
              <div className="sm:text-center lg:text-left">
                <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                  <span className="block">Home of</span>
                  <span className="block text-blue-600">Quality</span>
                </h1>
                <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                  Professional photography and videography services with comprehensive business management solutions. 
                  Capturing your moments with excellence while managing your business efficiently.
                </p>
                <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                  <div className="rounded-md shadow">
                    <Link href="/portfolio" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 md:py-4 md:text-lg md:px-10">
                      View Portfolio
                    </Link>
                  </div>
                  <div className="mt-3 rounded-md shadow sm:mt-0 sm:ml-3">
                    <Link href="/contact" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-blue-600 bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10">
                      Contact Us
                    </Link>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>
        <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
          <div className="h-56 w-full bg-gradient-to-r from-blue-400 to-blue-600 sm:h-72 md:h-96 lg:w-full lg:h-full flex items-center justify-center">
            <div className="text-white text-center">
              <div className="text-6xl mb-4">📸</div>
              <p className="text-xl font-semibold">Professional Media Services</p>
            </div>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <section id="services" className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-900">Our Services</h2>
            <p className="mt-4 text-lg text-gray-500">Comprehensive solutions for your media and business needs</p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="text-blue-600 text-3xl mb-4">📷</div>
              <h3 className="text-xl font-semibold mb-2">Photography</h3>
              <p className="text-gray-600">Professional photography services for events, portraits, and commercial projects.</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="text-blue-600 text-3xl mb-4">🎥</div>
              <h3 className="text-xl font-semibold mb-2">Videography</h3>
              <p className="text-gray-600">High-quality video production for documentaries, commercials, and events.</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="text-blue-600 text-3xl mb-4">💼</div>
              <h3 className="text-xl font-semibold mb-2">Business Solutions</h3>
              <p className="text-gray-600">Complete management systems for finance, HR, and customer relations.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-900">About Incyte Uganda</h2>
            <p className="mt-4 text-lg text-gray-500">Your trusted partner in media production and business management</p>
          </div>
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4">Our Mission</h3>
              <p className="text-gray-600 mb-4">
                To provide exceptional photography and videography services while offering comprehensive business management 
                solutions that help our clients succeed in their respective industries.
              </p>
              <h3 className="text-xl font-semibold mb-4">Why Choose Us</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Professional quality media production</li>
                <li>Comprehensive business management systems</li>
                <li>Experienced team of professionals</li>
                <li>Customer-centric approach</li>
                <li>Competitive pricing</li>
              </ul>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-semibold mb-4">Contact Information</h3>
              <div className="space-y-3">
                <p className="text-gray-600">
                  <strong>CEO:</strong> Patrick Musaazi
                </p>
                <p className="text-gray-600">
                  <strong>Phone:</strong> +256 705 298449
                </p>
                <p className="text-gray-600">
                  <strong>Mobile Money:</strong> +256 705 298449
                </p>
                <p className="text-gray-600">
                  <strong>Email:</strong> info@incyteuganda.com
                </p>
                <p className="text-gray-600">
                  <strong>Location:</strong> Kampala, Uganda
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p>&copy; 2024 Incyte Uganda - Home of Quality. All rights reserved.</p>
            <p className="mt-2 text-sm text-gray-400">Professional Photography & Videography Services</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

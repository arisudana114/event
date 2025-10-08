import ClientsSection from "@/components/ClientsSection";
import Navbar from "@/components/Navbar";
import Image from "next/image";

export default function HomePage() {
  const upcomingEvents = [
    {
      id: 1,
      name: "Summer Music Festival 2025",
      date: "July 20, 2025",
      location: "Jakarta Convention Center",
      image: "/table.jpeg",
    },
    {
      id: 2,
      name: "Startup Networking Night",
      date: "August 3, 2025",
      location: "Bali Startup Hub",
      image: "/table2.jpeg",
    },
    {
      id: 3,
      name: "Product Display",
      date: "September 15, 2025",
      location: "Bandung Creative Park",
      image: "/product.jpeg",
    },
  ];

  return (
    <main className="min-h-screen bg-white text-gray-900 flex flex-col pt-15">
      {/* Hero Section */}
      <section className="flex flex-col items-center text-center py-16 px-4 bg-gradient-to-b from-green-500 to-green-800 text-white">
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 leading-tight">
          Plan. Create. Celebrate.
        </h1>
        <p className="text-base sm:text-lg max-w-3xl mb-8 opacity-90">
          Salt and Light Decoration is your trusted event organizer in Jakarta.
          We plan and organize your music festivals to corporate gatherings,
          making sure your moments are unforgettable.
        </p>
        <a
          href="#events"
          className="px-6 py-3 bg-white text-green-600 font-semibold rounded-full shadow hover:bg-green-100 transition duration-500 hover:scale-105"
        >
          Explore Events
        </a>
      </section>

      <section>
        <ClientsSection />
      </section>

      {/* Upcoming Events */}
      <section id="events" className="py-16 px-4 sm:px-8 lg:px-16">
        <h2 className="text-2xl sm:text-3xl font-bold mb-8 text-center">
          Our Events
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {upcomingEvents.map((event) => (
            <div
              key={event.id}
              className="rounded-2xl shadow hover:shadow-lg transition overflow-hidden bg-gray-50"
            >
              {/* Center the image container */}
              <div className="flex justify-center p-2">
                <div className="relative w-full h-64 overflow-hidden rounded-2xl group">
                  <Image
                    src={event.image}
                    alt={event.name}
                    fill
                    className="object-cover transition-transform duration-[1000ms] ease-in-out group-hover:scale-110 object-center"
                  />
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg sm:text-xl font-semibold mb-1">
                  {event.name}
                </h3>
                <p className="text-gray-600 text-sm mb-1">📅 {event.date}</p>
                <p className="text-gray-600 text-sm mb-4">
                  📍 {event.location}
                </p>
                <button className="w-full py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm sm:text-base">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="bg-gray-100 py-16 px-4 sm:px-8 lg:px-16 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6">Why Choose Us?</h2>
        <p className="text-gray-700 leading-relaxed text-base sm:text-lg max-w-2xl mx-auto">
          We’re a full-service event management company specializing in
          high-impact experiences. Whether it’s a product launch, music concert,
          or wedding, we handle every detail with creativity and precision.
        </p>
      </section>

      {/* Footer */}
      <footer className="bg-green-600 text-white py-10 text-center px-4">
        <h3 className="text-lg sm:text-xl font-semibold mb-3">
          Ready to plan your next event?
        </h3>
        <a
          href="/contact"
          className="inline-block px-6 py-3 bg-white text-green-700 font-semibold rounded-full shadow hover:bg-green-100 transition text-sm sm:text-base"
        >
          Contact Us
        </a>
        <p className="mt-6 text-xs sm:text-sm opacity-80">
          © {new Date().getFullYear()} Salt and Light Decoration. All rights
          reserved.
        </p>
      </footer>
    </main>
  );
}

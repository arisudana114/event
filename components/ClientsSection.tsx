"use client";
import Image from "next/image";

export default function ClientsSection() {
  const clients = [
    "/skintific.png",
    "/biore.png",
    "/Revlon-Logo.png",
    "/unilever.png",
    "/indomie.png",
    "/shiseido.png",
  ];

  return (
    <section className="py-10 bg-gray-50 overflow-hidden">
      <div className="text-center mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold">Our Clients</h2>
        <p className="text-gray-600 mt-2 text-sm sm:text-base">
          Trusted by leading brands and partners
        </p>
      </div>

      <div className="relative flex overflow-x-hidden">
        <div className="flex animate-scroll whitespace-nowrap">
          {clients.concat(clients).map((logo, i) => (
            <div
              key={i}
              className="mx-8 flex items-center justify-center h-40 w-40 flex-shrink-0 bg-white rounded-lg shadow-sm"
            >
              <div className="relative w-28 h-28">
                <Image
                  src={logo}
                  alt={`Client ${i + 1}`}
                  fill
                  className="object-contain opacity-80 hover:opacity-100 transition"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

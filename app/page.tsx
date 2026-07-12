export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">

      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h1 className="text-5xl font-bold mb-4">
          🎨 Jaroe ART
        </h1>

        <p className="text-xl text-gray-300">
          Seni • Desain • Kreativitas
        </p>

        <p className="mt-8 text-gray-400 max-w-2xl mx-auto">
          Jaroe ART adalah studio kreatif yang bergerak di bidang desain grafis,
          ilustrasi, kaligrafi digital, branding, dan media promosi dengan
          mengutamakan kualitas serta kreativitas.
        </p>

        <a
          href="https://wa.me/6281325755075"
          className="inline-block mt-10 bg-green-600 hover:bg-green-700 px-8 py-4 rounded-xl font-semibold"
        >
          Hubungi via WhatsApp
        </a>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold mb-8">
          Layanan
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          <div className="bg-slate-900 p-6 rounded-xl">
            <h3>🎨 Desain Grafis</h3>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            <h3>🏢 Logo & Branding</h3>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            <h3>🖌️ Ilustrasi</h3>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            <h3>✍️ Kaligrafi Digital</h3>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            <h3>📱 Konten Media Sosial</h3>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            <h3>💻 Website Portofolio</h3>
          </div>

        </div>
      </section>

      <section className="bg-slate-900 py-16 px-6">

        <h2 className="text-3xl font-bold text-center">
          Kontak
        </h2>

        <div className="text-center mt-8 space-y-3">

          <p>📍 Ujong Gunong Rayeuk, Kota Bahagia, Aceh Selatan</p>

          <p>📞 0813-2575-5075</p>

          <p>✉️ alfurqanbahri2@gmail.com</p>

        </div>

      </section>

    </main>
  );
}

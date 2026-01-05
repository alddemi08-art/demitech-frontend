import services from "../data/services";

export default function ServicesPreview() {
  return (
    <section className="py-20 px-8">
      <h3 className="text-3xl font-bold text-center mb-12">Our Core Services</h3>
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {services.map((s) => (
          <div key={s.title} className="border p-6 rounded">
            <h4 className="font-semibold mb-2">{s.title}</h4>
            <p className="text-sm text-gray-600">{s.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

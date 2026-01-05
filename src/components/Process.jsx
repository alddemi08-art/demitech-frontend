import process from "../data/process";

export default function Process() {
  return (
    <section className="bg-gray-100 py-20 px-8">
      <h3 className="text-3xl font-bold text-center mb-12">
        Our Implementation Process
      </h3>
      <div className="max-w-4xl mx-auto space-y-4">
        {process.map((p, i) => (
          <div key={i} className="border-l-4 border-blue-600 pl-4">
            {p}
          </div>
        ))}
      </div>
    </section>
  );
}

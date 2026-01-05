export default function ProjectCard({ project }) {
  return (
    <div className="border rounded-lg overflow-hidden shadow-sm bg-white">
      <img
        src={project.image}
        alt={project.title}
        className="h-48 w-full object-cover"
      />

      <div className="p-5">
        <h3 className="font-semibold text-lg mb-1">
          {project.title}
        </h3>

        <p className="text-sm text-gray-500 mb-3">
          {project.clientType} · {project.location}
        </p>

        <div className="mb-3">
          <p className="text-sm font-medium">Scope:</p>
          <ul className="list-disc ml-5 text-sm text-gray-600">
            {project.scope.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-medium">Technologies:</p>
          <p className="text-sm text-gray-600">
            {project.technologies.join(", ")}
          </p>
        </div>
      </div>
    </div>
  );
}

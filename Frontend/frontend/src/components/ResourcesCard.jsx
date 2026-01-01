const ResourcesCard = ({ resource, onDelete }) => {
  if (!resource) return null;

  const handleDelete = async () => {
    const confirm = window.confirm("Delete this resource?");
    if (!confirm) return;

    await fetch(
      `http://localhost:5000/api/resources/${resource._id}`,
      {
        method: "DELETE",
      }
    );

    onDelete(resource._id);
  };

  return (
    <div className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl shadow p-6">
      <h2 className="text-xl font-semibold">{resource.title}</h2>

      <p className="text-sm text-blue-600 mb-2">
        {resource.category}
      </p>

      <p className="mb-4">{resource.description}</p>

      <div className="flex justify-between items-center">
        <a
          href={resource.link}
          target="_blank"
          rel="noreferrer"
          className="text-indigo-600 hover:underline"
        >
          Visit →
        </a>

        <button
          onClick={handleDelete}
          className="text-red-500 hover:text-red-700"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default ResourcesCard;

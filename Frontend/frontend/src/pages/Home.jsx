import { useEffect, useState } from "react";
import ResourcesCard from "../components/ResourcesCard";

function Home({darkMode,toggleDarkMode}) {
  const [resources, setResources] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    fetch("http://localhost:5000/api/resources")
      .then((res) => res.json())
      .then((data) => setResources(data))
      .catch((err) => console.error(err));
  }, []);

  const filteredResources = resources.filter((resource) => {
    const matchCategory =
      category === "All" || resource.category === category;

    const matchSearch = resource.title
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchCategory && matchSearch;
  });
  const handleDeleteResource = (id) => {
  setResources((prev) =>
    prev.filter((resource) => resource._id !== id)
  );
};


  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-10 transition-colors">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-900 dark:text-white">
        Developer Resource Hub
      </h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Search resources..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full max-w-md mx-auto block mb-6 p-2 border rounded  bg-white dark:bg-gray-800 dark:text-white"
      />
      <div className="flex justify-end mb-6">
        <button onClick={toggleDarkMode} className="px-4 py-2 rounded bg-gray-800 text-white dark:bg-yellow-400 dark:text-black transition" >{darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}</button>
      </div>

      {/* Category Filter */}
      <div className="flex justify-center gap-4 mb-10">
        {["All", "Frontend", "Backend", "Tools"].map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded ${
              category === cat
                ? "bg-indigo-600 text-white"
                : "bg-white border"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {filteredResources.map((resource) => (
  <ResourcesCard
    key={resource._id}
    resource={resource}
    onDelete={handleDeleteResource}
  />
))}

      </div>
    </div>
  );
}

export default Home;

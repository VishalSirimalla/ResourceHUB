import { useState } from "react";

function AddResource({ onAdd }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    link: "",
    category: "Frontend",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/api/resources", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await res.json();

    if (res.ok) {
      onAdd(data); // 🔥 update UI instantly
      setFormData({
        title: "",
        description: "",
        link: "",
        category: "Frontend",
      });
    } else {
      alert(data.message || "Failed to add resource");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow mb-10"
    >
      <h2 className="text-xl font-bold mb-4 dark:text-white">
        Add New Resource
      </h2>

      <input
        name="title"
        placeholder="Title"
        value={formData.title}
        onChange={handleChange}
        required
        className="w-full mb-3 p-2 border rounded dark:bg-gray-700 dark:text-white"
      />

      <input
        name="link"
        placeholder="Resource Link"
        value={formData.link}
        onChange={handleChange}
        required
        className="w-full mb-3 p-2 border rounded dark:bg-gray-700 dark:text-white"
      />

      <textarea
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
        className="w-full mb-3 p-2 border rounded dark:bg-gray-700 dark:text-white"
      />

      <select
        name="category"
        value={formData.category}
        onChange={handleChange}
        className="w-full mb-4 p-2 border rounded dark:bg-gray-700 dark:text-white"
      >
        <option>Frontend</option>
        <option>Backend</option>
        <option>Tools</option>
      </select>

      <button
        type="submit"
        className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
      >
        Add Resource
      </button>
    </form>
  );
}

export default AddResource;

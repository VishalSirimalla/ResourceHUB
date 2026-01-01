import { useEffect, useState } from "react";
import Home from "./pages/Home";
import "./App.css";
import AddResource from "./pages/AddResource";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  // Load saved theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);
    const handleAddResource = (newResource) => {
  setResources((prev) => [newResource, ...prev]);
};

  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      const newMode = !prev;

      if (newMode) {
        document.documentElement.classList.add("dark");
        localStorage.setItem("theme", "dark");
      } else {
        document.documentElement.classList.remove("dark");
        localStorage.setItem("theme", "light");
      }

      return newMode;
    });
  };

  return (<>
    <Home darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
    <AddResource onAdd={handleAddResource} />
  </>

  );
}

export default App;

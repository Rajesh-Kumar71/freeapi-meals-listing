import { useEffect, useState } from "react";

function App() {
  const [meals, setMeals] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const API_URL = "https://api.freeapi.app/api/v1/public/meals";

  async function fetchMeals() {
    try {
      setIsLoading(true);
      setErrorMessage("");

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Failed to fetch meals. Please try again.");
      }

      const result = await response.json();

      if (result?.data?.data) {
        setMeals(result.data.data);
      } else {
        setMeals([]);
      }
    } catch (error) {
      setErrorMessage(error.message);
      setMeals([]);
    } finally {
      setIsLoading(false);
    }
  }

  function handleThemeToggle() {
    setIsDarkMode(!isDarkMode);
  }

  function getIngredients(meal) {
    const ingredients = [];

    for (let index = 1; index <= 20; index++) {
      const ingredient = meal[`strIngredient${index}`];
      const measure = meal[`strMeasure${index}`];

      if (ingredient && ingredient.trim() !== "") {
        ingredients.push(`${measure || ""} ${ingredient}`.trim());
      }
    }

    return ingredients.slice(0, 5);
  }

  const categories = [
    "All",
    ...new Set(meals.map((meal) => meal.strCategory).filter(Boolean)),
  ];

  const filteredMeals = meals.filter((meal) => {
    const matchesSearch = meal.strMeal
      ?.toLowerCase()
      .includes(searchText.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || meal.strCategory === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  useEffect(() => {
    fetchMeals();
  }, []);

  return (
    <main
      className={
        isDarkMode
          ? "min-h-screen bg-slate-950 text-white"
          : "min-h-screen bg-orange-50 text-slate-900"
      }
    >
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Header */}
        <header
          className={
            isDarkMode
              ? "rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-lg"
              : "rounded-3xl border border-orange-100 bg-white p-6 shadow-lg"
          }
        >
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <p
                className={
                  isDarkMode
                    ? "mb-2 text-sm font-semibold text-orange-300"
                    : "mb-2 text-sm font-semibold text-orange-600"
                }
              >
                FreeAPI Meals Listing Interface
              </p>

              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Discover Delicious Meals
              </h1>

              <p
                className={
                  isDarkMode
                    ? "mt-3 max-w-2xl text-slate-300"
                    : "mt-3 max-w-2xl text-slate-600"
                }
              >
                Browse meals with category, country, image, ingredients, and
                recipe links using the FreeAPI Meals API.
              </p>
            </div>

            <button
              onClick={handleThemeToggle}
              className={
                isDarkMode
                  ? "rounded-full bg-orange-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-orange-300"
                  : "rounded-full bg-slate-900 px-5 py-3 font-semibold text-white transition hover:bg-slate-700"
              }
            >
              {isDarkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
            </button>
          </div>
        </header>

        {/* Search and Filter */}
        <section
          className={
            isDarkMode
              ? "mt-6 rounded-3xl border border-slate-800 bg-slate-900 p-5"
              : "mt-6 rounded-3xl border border-orange-100 bg-white p-5 shadow"
          }
        >
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold">
                Search meal
              </label>
              <input
                type="text"
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
                placeholder="Search by meal name..."
                className={
                  isDarkMode
                    ? "w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-orange-400"
                    : "w-full rounded-2xl border border-orange-200 bg-orange-50 px-4 py-3 text-slate-900 outline-none focus:border-orange-500"
                }
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Filter category
              </label>
              <select
                value={selectedCategory}
                onChange={(event) => setSelectedCategory(event.target.value)}
                className={
                  isDarkMode
                    ? "w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-orange-400"
                    : "w-full rounded-2xl border border-orange-200 bg-orange-50 px-4 py-3 text-slate-900 outline-none focus:border-orange-500"
                }
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* Status Messages */}
        {isLoading && (
          <div className="mt-10 text-center">
            <p className="text-lg font-semibold">Loading meals...</p>
          </div>
        )}

        {errorMessage && (
          <div className="mt-10 rounded-2xl bg-red-100 p-4 text-center text-red-700">
            {errorMessage}
          </div>
        )}

        {!isLoading && !errorMessage && filteredMeals.length === 0 && (
          <div className="mt-10 text-center">
            <p className="text-lg font-semibold">No meals found.</p>
          </div>
        )}

        {/* Meals Grid */}
        {!isLoading && !errorMessage && filteredMeals.length > 0 && (
          <section className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredMeals.map((meal) => (
              <article
                key={meal.idMeal}
                className={
                  isDarkMode
                    ? "overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-lg transition hover:-translate-y-1 hover:border-orange-400"
                    : "overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
                }
              >
                <img
                  src={meal.strMealThumb}
                  alt={meal.strMeal}
                  className="h-56 w-full object-cover"
                />

                <div className="p-5">
                  <div className="mb-3 flex flex-wrap gap-2">
                    <span
                      className={
                        isDarkMode
                          ? "rounded-full bg-orange-400 px-3 py-1 text-xs font-bold text-slate-950"
                          : "rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-700"
                      }
                    >
                      {meal.strCategory || "General"}
                    </span>

                    <span
                      className={
                        isDarkMode
                          ? "rounded-full bg-slate-800 px-3 py-1 text-xs font-bold text-slate-200"
                          : "rounded-full bg-pink-100 px-3 py-1 text-xs font-bold text-pink-700"
                      }
                    >
                      {meal.strArea || "Unknown"}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold">{meal.strMeal}</h2>

                  <p
                    className={
                      isDarkMode
                        ? "mt-3 line-clamp-3 text-sm leading-6 text-slate-300"
                        : "mt-3 line-clamp-3 text-sm leading-6 text-slate-600"
                    }
                  >
                    {meal.strInstructions || "Recipe instructions not available."}
                  </p>

                  <div className="mt-4">
                    <h3 className="mb-2 text-sm font-bold">Main Ingredients</h3>

                    <ul
                      className={
                        isDarkMode
                          ? "space-y-1 text-sm text-slate-300"
                          : "space-y-1 text-sm text-slate-600"
                      }
                    >
                      {getIngredients(meal).map((ingredient, index) => (
                        <li key={index}>• {ingredient}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-3">
                    {meal.strYoutube && (
                      <a
                        href={meal.strYoutube}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full bg-red-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-600"
                      >
                        Watch Recipe
                      </a>
                    )}

                    {meal.strSource && (
                      <a
                        href={meal.strSource}
                        target="_blank"
                        rel="noreferrer"
                        className={
                          isDarkMode
                            ? "rounded-full border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-orange-400"
                            : "rounded-full border border-orange-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-orange-500"
                        }
                      >
                        Source
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </section>
        )}
      </section>
    </main>
  );
}

export default App;
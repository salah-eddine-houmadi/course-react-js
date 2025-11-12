import { useState, useEffect } from "react";

export default function ProductList() {
  const [allProducts, setAllProducts] = useState([]);
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const getProducts = () => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => {
        setAllProducts(data);
        setProducts(data);
      })
      .catch((error) => console.error("Erreur :", error));
  };

  useEffect(() => {
    getProducts();
  }, []);

  const applyFilters = (searchTerm = search, category = selectedCategory) => {
    const term = searchTerm.trim().toLowerCase();

    let filtered = allProducts;

    if (category && category !== "all") {
      filtered = filtered.filter(
        (p) => p.category && p.category.toLowerCase() === category.toLowerCase()
      );
    }

    if (term) {
      filtered = filtered.filter((p) => p.title.toLowerCase().includes(term));
    }

    setProducts(filtered);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    applyFilters(search, selectedCategory);
  };

  const resetSearch = () => {
    setSearch("");
    setSelectedCategory("all");
    setProducts(allProducts);
  };

  const getCategories = () => {
    const cats = Array.from(new Set(allProducts.map((p) => p.category))).filter(
      Boolean
    );
    return cats;
  };

  const displayCategories = () => {
    const cats = getCategories();
    return (
      <>
        <button
          type="button"
          className={`btn btn-sm me-1 ${
            selectedCategory === "all" ? "btn-primary" : "btn-outline-primary"
          }`}
          onClick={() => {
            setSelectedCategory("all");
            applyFilters(search, "all");
          }}
        >
          All
        </button>

        {cats.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`btn btn-sm me-1 ${
              selectedCategory === cat ? "btn-primary" : "btn-outline-primary"
            }`}
            onClick={() => {
              setSelectedCategory(cat);
              applyFilters(search, cat);
            }}
          >
            {cat}
          </button>
        ))}
      </>
    );
  };

  return (
    <div className="container-fluid mx-auto w-75 my-3">
      <h1>Liste des produits :</h1>

      <form className="mb-4" onSubmit={handleSearch}>
        <div className="row g-3 align-items-center">
          <div className="col-auto">
            <label htmlFor="search" className="col-form-label">
              Rechercher un produit :
            </label>
          </div>
          <div className="col-auto">
            <input
              type="text"
              id="search"
              className="form-control"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
              }}
              placeholder="Nom du produit..."
            />
          </div>
          <div className="col-auto">
            <input type="submit" value="Search" className="btn btn-primary" />
            <button
              type="button"
              className="btn btn-secondary ms-2"
              onClick={resetSearch}
            >
              Reset
            </button>
          </div>
        </div>

        <div className="row g-3 align-items-center mt-3">
          <div className="btn-group">{displayCategories()}</div>
        </div>
      </form>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>#ID</th>
            <th>Title</th>
            <th>Price ($)</th>
            <th>Category</th>
            <th>Image</th>
            <th>Rating</th>
          </tr>
        </thead>

        <tbody>
          {products.length === 0 ? (
            <tr>
              <td colSpan="6" className="text-center">
                Aucun produit trouvé.
              </td>
            </tr>
          ) : (
            products.map((product) => (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>{product.title}</td>
                <td>{product.price}</td>
                <td>{product.category}</td>
                <td>
                  <img
                    src={product.image}
                    alt={product.title}
                    width="50"
                    height="50"
                  />
                </td>
                <td>
                  <span
                    className={`badge ${
                      product.rating.rate >= 4
                        ? "bg-success"
                        : product.rating.rate >= 3
                        ? "bg-warning"
                        : "bg-danger"
                    }`}
                  >
                    {product.rating.rate} / 5
                  </span>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

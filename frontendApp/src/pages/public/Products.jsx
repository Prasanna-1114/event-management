import { useEffect, useState } from "react";
import { fetchProducts, deleteProduct } from "../../services/api/productApi";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

export default function EventAddons() {
  const { cart, addItem, increase, decrease } = useCart();
  const [data, setData] = useState([]);
  const { isLoggedIn, isAdmin, requireLogin } = useAuth();
  const navigate = useNavigate();
  /* ✅ MUST be defined before useEffect */
  const groupByCategory = (products = []) => {
    const map = {};

    products.forEach((p) => {
      if (!map[p.category]) {
        map[p.category] = [];
      }
      map[p.category].push(p);
    });

    return Object.keys(map).map((cat) => ({
      category: cat,
      items: map[cat],
    }));
  };

  const handleDelete = async (pkgId) => {
    if (!isAdmin) return alert("Unauthorized");
    if (!window.confirm("Are you sure you want to delete this product?"))
      return;

    try {
      await deleteProduct(pkgId, token);
      const updatedProducts = await fetchProducts();
      setData(groupByCategory(updatedProducts));
    } catch (err) {
      alert(`Deletion failed: ${err.message}`);
    }
  };

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const products = await fetchProducts();
        setData(groupByCategory(products));
      } catch (err) {
        console.error("Failed to load products", err);
      }
    };

    loadProducts();
  }, []);

  return (
    <div className="bg-[#fffdf7]">
      <div className="max-w-7xl mx-auto px-6 py-8 bg-[#fffdf7]">
        <h2
          className="text-3xl font-bold text-center mb-6"
          style={{ fontFamily: "Playfair Display" }}
        >
          Venora Services
        </h2>

        {isAdmin && (
          <div className="mb-6 text-right">
            <Link
              to="/admin/products/new"
              className="bg-[#B87C4C] text-white py-2 px-4 rounded-lg transition"
            >
              + Add New Product
            </Link>
          </div>
        )}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* LEFT CATEGORY */}
          <div className="bg-white shadow rounded-xl p-4 h-fit">
            <h3 className="font-semibold mb-4">Select a service</h3>

            <div className="grid grid-cols-2 gap-3">
              {data.map((section) => (
                <button
                  key={section.category}
                  onClick={() =>
                    document
                      .getElementById(section.category)
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="text-sm bg-gray-100 rounded-lg py-3 hover:bg-gray-200"
                >
                  {section.category}
                </button>
              ))}
            </div>
          </div>

          {/* MAIN CONTENT */}
          <div className="lg:col-span-3 space-y-14">
            {data.map((section) => (
              <div key={section.category} id={section.category}>
                <h2
                  className="text-2xl font-bold mb-6 uppercase"
                  style={{ fontFamily: "Playfair Display" }}
                >
                  {section.category}
                </h2>

                {section.items.map((item) => {
                  const itemKey = item._id;

                  return (
                    <div key={itemKey} className="flex gap-4 border-b py-6">
                      <img
                        src={item.img || "/placeholder.png"}
                        className="w-32 h-32 rounded-lg object-cover"
                        alt={item.title}
                      />

                      <div className="flex-1">
                        <h4 className="font-semibold">{item.title}</h4>
                        <p className="text-sm text-gray-500">{item.desc}</p>
                        <p className="mt-1 font-semibold">₹{item.price}</p>
                      </div>
                      {isAdmin && (
                        <button
                          onClick={() => handleDelete(itemKey)}
                          className=" text-[#B87C4C] px-2 bg-[#F7F1DE] rounded-md mt-2 h-8"
                        >
                          Delete
                        </button>
                      )}

                      {/* ADD / COUNTER */}
                      {isLoggedIn && !isAdmin && (
                        <div className="flex items-center border border-[#B87C4C] rounded-md h-8">
                          {cart[itemKey] ? (
                            <>

                              <span className="px-2 font-medium text-[#B87C4C]">
                                Added
                              </span>

                             
                            </>
                          ) : (
                            <button
                              onClick={() => {
                                if (!requireLogin()) {
                                  navigate("/login");
                                  return;
                              }
                                addItem(item._id, {
                                  name: item.title,
                                  price: item.price,
                                  img: item.img,
                                  type: "product",
                                });
                              }}
                              className="px-3 text-[#B87C4C] font-medium"
                            >
                              Add
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

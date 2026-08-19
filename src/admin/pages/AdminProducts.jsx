import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { supabase } from "../../services/supabase";

function AdminProducts() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("Products")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Products error:", error);
    }

    setProducts(data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const deleteProduct = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    const { error } = await supabase
      .from("Products")
      .delete()
      .eq("id", id);

    if (error) {
      console.error("Delete error:", error);
      alert(error.message);
      return;
    }

    setProducts((previous) =>
      previous.filter((product) => product.id !== id)
    );
  };

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Products
          </h1>

          <p className="text-gray-500 mt-2">
            Manage your Anib Soles products.
          </p>
        </div>

        <button
          onClick={() => navigate("/admin/products/add")}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-medium"
        >
          <Plus size={20} />
          Add Product
        </button>
      </div>

      {/* Products */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-gray-500">
            Loading products...
          </div>
        ) : products.length === 0 ? (
          <div className="p-10 text-center text-gray-500">
            No products added yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="text-left px-6 py-4 text-sm font-semibold">
                    Product
                  </th>

                  <th className="text-left px-6 py-4 text-sm font-semibold">
                    Category
                  </th>

                  <th className="text-left px-6 py-4 text-sm font-semibold">
                    Price
                  </th>

                  <th className="text-left px-6 py-4 text-sm font-semibold">
                    Stock
                  </th>

                  <th className="text-left px-6 py-4 text-sm font-semibold">
                    Status
                  </th>

                  <th className="text-right px-6 py-4 text-sm font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {products.map((product) => (
                  <tr key={product.id}>
                    {/* Product */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        {product.images?.[0] ? (
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-14 h-14 object-cover rounded-lg"
                          />
                        ) : (
                          <div className="w-14 h-14 bg-gray-100 rounded-lg flex items-center justify-center text-xs text-gray-400">
                            No image
                          </div>
                        )}

                        <div>
                          <p className="font-medium text-gray-900">
                            {product.name}
                          </p>

                          <p className="text-sm text-gray-500">
                            {product.slug}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="px-6 py-4 text-gray-600">
                      {product.category}
                    </td>

                    {/* Price */}
                    <td className="px-6 py-4 font-medium">
                      ₦
                      {Number(
                        product.price
                      ).toLocaleString()}
                    </td>

                    {/* Stock */}
                    <td className="px-6 py-4">
                      <span
                        className={
                          Number(product.stock) <= 5
                            ? "text-red-600 font-semibold"
                            : "text-gray-700"
                        }
                      >
                        {product.stock}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-6 py-4">
                      {Number(product.stock) > 0 ? (
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                          Active
                        </span>
                      ) : (
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700">
                          Out of Stock
                        </span>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() =>
                            navigate(
                              `/admin/products/edit/${product.id}`
                            )
                          }
                          className="p-2 rounded-lg hover:bg-gray-100"
                          title="Edit product"
                        >
                          <Pencil size={18} />
                        </button>

                        <button
                          onClick={() =>
                            deleteProduct(product.id)
                          }
                          className="p-2 rounded-lg hover:bg-red-50 text-red-600"
                          title="Delete product"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminProducts;
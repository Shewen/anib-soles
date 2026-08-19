import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../services/supabase";

function AdminCategories() {
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories();
  }, []);

  // Fetch categories
  const fetchCategories = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("Categories")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Categories error:", error);
    }

    setCategories(data || []);
    setLoading(false);
  };

  // Delete category
  const handleDelete = async (category) => {
  const confirmed = window.confirm(
    `Are you sure you want to delete "${category.name}"?`
  );

  if (!confirmed) return;

  try {
    // Check if products are using this category
    const { data: products, error: productsError } = await supabase
      .from("Products")
      .select("id")
      .eq("category", category.slug);

    if (productsError) {
      console.error("Products check error:", productsError);
      alert(productsError.message);
      return;
    }

    // Don't delete if products are using it
    if (products && products.length > 0) {
      alert(
        `You cannot delete "${category.name}" because ${products.length} product(s) are using this category.`
      );
      return;
    }

    // Delete category and return the deleted row
    console.log("Category ID:", category.id);
console.log("Category:", category);
    const { data: deletedCategory, error: deleteError } = await supabase
      .from("Categories")
      .delete()
      .eq("id", category.id)
      .select();

    if (deleteError) {
      console.error("Delete category error:", deleteError);
      alert(deleteError.message);
      return;
    }

    // Check whether anything was actually deleted
    if (!deletedCategory || deletedCategory.length === 0) {
      alert(
        "The category was not deleted. Supabase did not return a deleted row."
      );

      console.log("Delete response:", deletedCategory);
      return;
    }

    console.log("Deleted category:", deletedCategory);

    alert("Category deleted successfully!");

    // Remove it immediately from the screen
    setCategories((previous) =>
      previous.filter((item) => item.id !== category.id)
    );

  } catch (error) {
    console.error("Delete error:", error);
    alert(error.message);
  }
};

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-gray-500">
          Loading categories...
        </p>
      </div>
    );
  }

  return (
    <div>

      {/* Header */}

      <div className="flex items-center justify-between mb-8">

        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Categories
          </h1>

          <p className="text-gray-500 mt-2">
            Manage your store categories.
          </p>
        </div>

        <button
          onClick={() => navigate("/admin/categories/add")}
          className="bg-[#0F172A] text-white px-5 py-3 rounded-xl hover:bg-[#D2B48C] hover:text-[#0F172A] transition"
        >
          Add Category
        </button>

      </div>

      {/* Categories */}

      {categories.length === 0 ? (

        <div className="bg-white rounded-2xl p-10 text-center shadow-sm border">

          <h2 className="text-xl font-bold">
            No categories found
          </h2>

          <p className="text-gray-500 mt-2">
            Create your first category.
          </p>

        </div>

      ) : (

        <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead className="bg-gray-50 border-b">

                <tr>

                  <th className="text-left p-5">
                    Image
                  </th>

                  <th className="text-left p-5">
                    Name
                  </th>

                  <th className="text-left p-5">
                    Slug
                  </th>

                  <th className="text-left p-5">
                    Created
                  </th>

                  <th className="text-left p-5">
                    Actions
                  </th>

                </tr>

              </thead>

              <tbody className="divide-y">

                {categories.map((category) => (

                  <tr key={category.id}>

                    {/* Image */}

                    <td className="p-5">

                      {category.image ? (

                        <img
                          src={category.image}
                          alt={category.name}
                          className="w-16 h-16 object-cover rounded-xl"
                        />

                      ) : (

                        <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center text-xs text-gray-400">
                          No image
                        </div>

                      )}

                    </td>

                    {/* Name */}

                    <td className="p-5 font-semibold">
                      {category.name}
                    </td>

                    {/* Slug */}

                    <td className="p-5 text-gray-500">
                      {category.slug}
                    </td>

                    {/* Created */}

                    <td className="p-5 text-gray-500">

                      {new Date(
                        category.created_at
                      ).toLocaleDateString()}

                    </td>

                    {/* Actions */}

                    <td className="p-5">

                      <div className="flex gap-2">

                        <button
                          onClick={() =>
                            navigate(
                              `/admin/categories/edit/${category.id}`
                            )
                          }
                          className="px-4 py-2 border rounded-lg hover:bg-gray-50"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() =>
                            handleDelete(category)
                          }
                          className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100"
                        >
                          Delete
                        </button>

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      )}

    </div>
  );
}

export default AdminCategories;
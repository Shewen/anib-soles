import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { supabase } from "../../services/supabase";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [categories, setCategories] = useState([]);
  const [existingImages, setExistingImages] = useState([]);
  const [newImages, setNewImages] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
    price: "",
    category: "",
    stock: "",
    rating: "0",
    featured: false,
    best_seller: false,
    sizes: [],
    colors: [],
  });

  const sizes = ["37", "38", "39", "40", "41", "42", "43", "44", "45"];
  const colors = [
  "Black",
  "Brown",
  "White",
  "Tan",
  "Blue",
  "Red",
  "Green",
];

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);

      const [{ data: product, error: productError }, { data: categoryData }] =
        await Promise.all([
          supabase
            .from("Products")
            .select("*")
            .eq("id", id)
            .single(),

          supabase
            .from("Categories")
            .select("*")
            .order("name"),
        ]);

      if (productError) {
        console.error("Product error:", productError);
        alert("Unable to load product.");
        navigate("/admin/products");
        return;
      }

      setCategories(categoryData || []);

      setFormData({
        name: product.name || "",
        slug: product.slug || "",
        description: product.description || "",
        price: product.price || "",
        category: product.category || "",
        stock: product.stock || "",
        rating: product.rating || "0",
        featured: product.featured || false,
        best_seller: product.best_seller || false,
        sizes: product.sizes || [],
        colors: product.colors || [],
      });

      setExistingImages(product.images || []);
      setLoading(false);
    };

    loadData();
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSizeChange = (size) => {
    setFormData((previous) => {
      const sizes = previous.sizes.includes(size)
        ? previous.sizes.filter((item) => item !== size)
        : [...previous.sizes, size];

      return {
        ...previous,
        sizes,
      };
    });
  };

{/* Colors */}
const handleColorChange = (color) => {
  setFormData((previous) => {
    const colors = previous.colors.includes(color)
      ? previous.colors.filter((item) => item !== color)
      : [...previous.colors, color];

    return {
      ...previous,
      colors,
    };
  });
};

<div>
  <label className="block text-sm font-medium mb-3">
    Available Colors
  </label>

  <div className="flex flex-wrap gap-3">
    {colors.map((color) => (
      <button
        type="button"
        key={color}
        onClick={() => handleColorChange(color)}
        className={`px-4 py-2 rounded-lg border ${
          formData.colors.includes(color)
            ? "bg-blue-600 text-white border-blue-600"
            : "bg-white text-gray-700"
        }`}
      >
        {color}
      </button>
    ))}
  </div>
</div>





  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);

    setNewImages((previous) => [
      ...previous,
      ...files,
    ]);
  };

  const removeExistingImage = (index) => {
    setExistingImages((previous) =>
      previous.filter((_, i) => i !== index)
    );
  };

  const removeNewImage = (index) => {
    setNewImages((previous) =>
      previous.filter((_, i) => i !== index)
    );
  };

  const uploadNewImages = async () => {
    const uploadedUrls = [];

    for (const file of newImages) {
      const fileName = `${Date.now()}-${file.name}`;

      const { error } = await supabase.storage
        .from("products")
        .upload(fileName, file);

      if (error) {
        throw error;
      }

      const {
        data: { publicUrl },
      } = supabase.storage
        .from("products")
        .getPublicUrl(fileName);

      uploadedUrls.push(publicUrl);
    }

    return uploadedUrls;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);

    try {
      const uploadedUrls = await uploadNewImages();

      const allImages = [
        ...existingImages,
        ...uploadedUrls,
      ];

      const { error } = await supabase
        .from("Products")
        .update({
          name: formData.name,
          slug: formData.slug,
          description: formData.description,
          price: Number(formData.price),
          category: formData.category,
          stock: Number(formData.stock),
          rating: Number(formData.rating),
          featured: formData.featured,
          best_seller: formData.best_seller,
          sizes: formData.sizes,
          colors: formData.colors,
          images: allImages,
        })
        .eq("id", id);

      if (error) {
        console.error("Update error:", error);
        alert(error.message);
        return;
      }

      alert("Product updated successfully!");

      navigate("/admin/products");
    } catch (error) {
      console.error("Error:", error);
      alert(error.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-gray-500">
          Loading product...
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Edit Product
        </h1>

        <p className="text-gray-500 mt-2">
          Update your Anib Soles product.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-8"
      >
        {/* Name */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Product Name
          </label>

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full border rounded-lg px-4 py-3"
          />
        </div>

        {/* Slug */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Slug
          </label>

          <input
            type="text"
            name="slug"
            value={formData.slug}
            onChange={handleChange}
            required
            className="w-full border rounded-lg px-4 py-3"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Description
          </label>

          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="5"
            className="w-full border rounded-lg px-4 py-3"
          />
        </div>

        {/* Price + Stock */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium mb-2">
              Price (₦)
            </label>

            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              min="0"
              required
              className="w-full border rounded-lg px-4 py-3"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Stock
            </label>

            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              min="0"
              required
              className="w-full border rounded-lg px-4 py-3"
            />
          </div>
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Category
          </label>

          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
            className="w-full border rounded-lg px-4 py-3"
          >
            <option value="">
              Select category
            </option>

            {categories.map((category) => (
              <option
                key={category.id}
                value={category.slug}
              >
                {category.name}
              </option>
            ))}
          </select>
        </div>

        {/* Existing Images */}
        <div>
          <label className="block text-sm font-medium mb-3">
            Current Images
          </label>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {existingImages.map((image, index) => (
              <div
                key={`${image}-${index}`}
                className="relative"
              >
                <img
                  src={image}
                  alt={`Product ${index + 1}`}
                  className="w-full h-32 object-cover rounded-lg border"
                />

                <button
                  type="button"
                  onClick={() =>
                    removeExistingImage(index)
                  }
                  className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-7 h-7"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Add New Images */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Add New Images
          </label>

          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageChange}
            className="w-full border rounded-lg px-4 py-3"
          />

          {newImages.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
              {newImages.map((image, index) => (
                <div
                  key={`${image.name}-${index}`}
                  className="relative"
                >
                  <img
                    src={URL.createObjectURL(image)}
                    alt={`New image ${index + 1}`}
                    className="w-full h-32 object-cover rounded-lg border"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      removeNewImage(index)
                    }
                    className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-7 h-7"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sizes */}
        <div>
          <label className="block text-sm font-medium mb-3">
            Available Sizes
          </label>

          <div className="flex flex-wrap gap-3">
            {sizes.map((size) => (
              <button
                type="button"
                key={size}
                onClick={() => handleSizeChange(size)}
                className={`px-4 py-2 rounded-lg border ${
                  formData.sizes.includes(size)
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white text-gray-700"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Colors */}

        <div>
          <label className="block text-sm font-medium mb-3">
            Available Colors
          </label>

          <div className="flex flex-wrap gap-3">
            {colors.map((color) => (
              <button
                type="button"
                key={color}
                onClick={() => handleColorChange(color)}
                className={`px-4 py-2 rounded-lg border ${
                  formData.colors.includes(color)
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white text-gray-700"
                }`}
              >
                {color}
              </button>
            ))}
          </div>
        </div>

        {/* Rating */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Rating
          </label>

          <input
            type="number"
            name="rating"
            value={formData.rating}
            onChange={handleChange}
            min="0"
            max="5"
            step="0.1"
            className="w-full border rounded-lg px-4 py-3"
          />
        </div>

        {/* Options */}
        <div className="space-y-4">
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              name="featured"
              checked={formData.featured}
              onChange={handleChange}
            />
            <span>Featured Product</span>
          </label>

          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              name="best_seller"
              checked={formData.best_seller}
              onChange={handleChange}
            />
            <span>Best Seller</span>
          </label>
        </div>

        {/* Buttons */}
        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => navigate("/admin/products")}
            className="px-6 py-3 border rounded-lg"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={saving}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium disabled:opacity-50"
          >
            {saving ? "Saving Changes..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditProduct;
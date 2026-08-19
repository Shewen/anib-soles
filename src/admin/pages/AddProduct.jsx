import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../services/supabase";

function AddProduct() {
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchingCategories, setFetchingCategories] = useState(true);
const [images, setImages] = useState([]);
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

  useEffect(() => {
    const fetchCategories = async () => {
      const { data, error } = await supabase
        .from("Categories")
        .select("*")
        .order("name");

      if (error) {
        console.error("Categories error:", error);
      }

      setCategories(data || []);
      setFetchingCategories(false);
    };

    fetchCategories();
  }, []);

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

  const createSlug = (name) => {
    return name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  };

  const handleNameChange = (e) => {
    const name = e.target.value;

    setFormData((previous) => ({
      ...previous,
      name,
      slug: createSlug(name),
    }));
  };


const handleImageChange = (e) => {
  const selectedFiles = Array.from(e.target.files);

  setImages((previous) => [
    ...previous,
    ...selectedFiles,
  ]);
};



const uploadImages = async () => {
  const uploadedUrls = [];

  for (const file of images) {
    const fileName = `${Date.now()}-${file.name}`;

    const { error } = await supabase.storage
      .from("products")
      .upload(fileName, file);

    if (error) {
      console.error("Image upload error:", error);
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

    if (images.length === 0) {
    alert("Please select at least one product image.");
    return;
  }

  setLoading(true);

  try {
    const imageUrls = await uploadImages();

    const { error } = await supabase

    
      .from("Products")
      .insert([
        {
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
          images: imageUrls,

        },
      ]);

        if (error) {
      console.error("Product error:", error);
      alert(error.message);
      return;
    }

    alert("Product added successfully!");

    navigate("/admin/products");
  } catch (error) {
    console.error("Error:", error);
    alert(error.message);
  } finally {
    setLoading(false);
  }
};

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

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Add Product
        </h1>

        <p className="text-gray-500 mt-2">
          Add a new product to Anib Soles.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-8"
      >
        {/* Product Name */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Product Name
          </label>

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleNameChange}
            placeholder="e.g. Classic Leather Shoe"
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
            value={formData.slug}
            readOnly
            className="w-full border rounded-lg px-4 py-3 bg-gray-50"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Description
          </label>

<div>
  <label className="block text-sm font-medium mb-2">
    Product Images
  </label>

  <input
    type="file"
    accept="image/*"
    multiple
    onChange={handleImageChange}
    className="w-full border rounded-lg px-4 py-3"
  />

  <p className="text-sm text-gray-500 mt-2">
    You can select multiple images.
  </p>

  {images.length > 0 && (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
      {images.map((image, index) => (
        <div
          key={`${image.name}-${index}`}
          className="relative"
        >
          <img
            src={URL.createObjectURL(image)}
            alt={`Product ${index + 1}`}
            className="w-full h-32 object-cover rounded-lg border"
          />

          <button
            type="button"
            onClick={() => {
              setImages((previous) =>
                previous.filter((_, i) => i !== index)
              );
            }}
            className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-7 h-7"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  )}
</div>


          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="5"
            placeholder="Describe the product..."
            className="w-full border rounded-lg px-4 py-3"
          />
        </div>

        {/* Price / Stock */}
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
        {/* Category */}
<div>
  <label className="block text-sm font-medium mb-2">
    Category
  </label>

  {fetchingCategories ? (
    <p className="text-gray-500">
      Loading categories...
    </p>
  ) : (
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

        {/* Submit */}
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
            disabled={loading}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium disabled:opacity-50"
          >
            {loading ? "Adding Product..." : "Add Product"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddProduct;
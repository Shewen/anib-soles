import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../services/supabase";

function AddCategory() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleNameChange = (value) => {
    setName(value);

    const generatedSlug = value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    setSlug(generatedSlug);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!name.trim()) {
      setError("Category name is required.");
      return;
    }

    if (!image) {
      setError("Please select a category image.");
      return;
    }

    setLoading(true);

    try {
      const fileName = `${Date.now()}-${image.name}`;

      // Upload image
      const { error: uploadError } = await supabase.storage
        .from("categories")
        .upload(fileName, image);

      if (uploadError) {
        throw uploadError;
      }

      // Get public image URL
      const {
        data: { publicUrl },
      } = supabase.storage
        .from("categories")
        .getPublicUrl(fileName);

      // Save category
      const { error: categoryError } = await supabase
        .from("Categories")
        .insert([
          {
            name: name.trim(),
            slug: slug.trim(),
            image: publicUrl,
          },
        ]);

      if (categoryError) {
        throw categoryError;
      }

      alert("Category added successfully!");

      navigate("/admin/categories");

    } catch (error) {
      console.error("Add category error:", error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl">

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Add Category
        </h1>

        <p className="text-gray-500 mt-2">
          Create a new store category.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl border shadow-sm p-8 space-y-6"
      >

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl">
            {error}
          </div>
        )}

        {/* Category Name */}

        <div>
          <label className="block font-medium mb-2">
            Category Name
          </label>

          <input
            type="text"
            value={name}
            onChange={(e) => handleNameChange(e.target.value)}
            placeholder="e.g. Men's Shoes"
            required
            className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-[#D2B48C]"
          />
        </div>

        {/* Slug */}

        <div>
          <label className="block font-medium mb-2">
            Slug
          </label>

          <input
            type="text"
            value={slug}
            readOnly
            className="w-full border rounded-xl px-4 py-3 bg-gray-50"
          />
        </div>

        {/* Image */}

        <div>
          <label className="block font-medium mb-2">
            Category Image
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            required
            className="w-full border rounded-xl px-4 py-3"
          />

          <p className="text-sm text-gray-400 mt-2">
            Choose a clear image representing this category.
          </p>
        </div>

        {/* Preview */}

        {preview && (
          <div>
            <p className="font-medium mb-2">
              Image Preview
            </p>

            <img
              src={preview}
              alt="Category preview"
              className="w-40 h-40 object-cover rounded-xl border"
            />
          </div>
        )}

        {/* Buttons */}

        <div className="flex gap-4 pt-4">

          <button
            type="button"
            onClick={() => navigate("/admin/categories")}
            className="px-6 py-3 border rounded-xl hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 bg-[#0F172A] text-white rounded-xl hover:bg-[#D2B48C] hover:text-[#0F172A] transition disabled:opacity-50"
          >
            {loading ? "Saving..." : "Save Category"}
          </button>

        </div>

      </form>
    </div>
  );
}

export default AddCategory;
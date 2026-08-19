import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { supabase } from "../../services/supabase";

function EditCategory() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [currentImage, setCurrentImage] = useState("");
  const [newImage, setNewImage] = useState(null);
  const [preview, setPreview] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchCategory();
  }, [id]);

  const fetchCategory = async () => {
    const { data, error } = await supabase
      .from("Categories")
      .select("*")
      .eq("id", id)
      .single();

    if (error) {
      console.error("Category error:", error);
      setError(error.message);
      setLoading(false);
      return;
    }

    setName(data.name || "");
    setSlug(data.slug || "");
    setCurrentImage(data.image || "");

    setLoading(false);
  };

  const createSlug = (value) => {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  };

  const handleNameChange = (value) => {
    setName(value);
    setSlug(createSlug(value));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setNewImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSaving(true);

    try {
      let imageUrl = currentImage;

      // Upload new image if selected
      if (newImage) {
        const fileName = `${Date.now()}-${newImage.name}`;

        const { error: uploadError } = await supabase.storage
          .from("categories")
          .upload(fileName, newImage);

        if (uploadError) {
          throw uploadError;
        }

        const {
          data: { publicUrl },
        } = supabase.storage
          .from("categories")
          .getPublicUrl(fileName);

        imageUrl = publicUrl;
      }

      // Update category
      const { data: updatedCategory, error: updateError } = await supabase
  .from("Categories")
  .update({
    name: name.trim(),
    slug: slug.trim(),
    image: imageUrl,
  })
  .eq("id", id)
  .select();

if (updateError) {
  throw updateError;
}

console.log("UPDATED CATEGORY:", updatedCategory);

if (!updatedCategory || updatedCategory.length === 0) {
  throw new Error(
    "No category was updated. Check the Categories UPDATE policy."
  );
}

alert("Category updated successfully!");

navigate("/admin/categories");

    } catch (error) {
      console.error("Update category error:", error);
      setError(error.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-10">
        Loading category...
      </div>
    );
  }

  return (
    <div className="max-w-3xl">

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Edit Category
        </h1>

        <p className="text-gray-500 mt-2">
          Update your store category.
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

        {/* Name */}

        <div>
          <label className="block font-medium mb-2">
            Category Name
          </label>

          <input
            type="text"
            value={name}
            onChange={(e) => handleNameChange(e.target.value)}
            required
            className="w-full border rounded-xl px-4 py-3"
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

        {/* Current Image */}

        {currentImage && (
          <div>
            <p className="font-medium mb-2">
              Current Image
            </p>

            <img
              src={currentImage}
              alt={name}
              className="w-40 h-40 object-cover rounded-xl border"
            />
          </div>
        )}

        {/* New Image */}

        <div>
          <label className="block font-medium mb-2">
            Replace Image
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full border rounded-xl px-4 py-3"
          />
        </div>

        {/* Preview */}

        {preview && (
          <div>
            <p className="font-medium mb-2">
              New Image Preview
            </p>

            <img
              src={preview}
              alt="New category"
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
            disabled={saving}
            className="px-6 py-3 bg-[#0F172A] text-white rounded-xl hover:bg-[#D2B48C] hover:text-[#0F172A] transition disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>

        </div>

      </form>
    </div>
  );
}

export default EditCategory;
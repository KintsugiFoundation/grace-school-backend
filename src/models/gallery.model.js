
import Gallery from "../data/createGalleryTable.js";
import Category from "../data/createCategoryTable.js";

export const createGalleryService = async (categoryId, gallery) => {
  const category = await Category.findById(categoryId);

  if (!category) {
    throw new Error("Gallery category not found");
  }

  const newGallery = new Gallery({
    category_id: categoryId,
    gallery,
  });

  return newGallery.save();
};

export const getAllGalleriesService = async () => {
  return Gallery.find()
    .populate("category_id")
    .sort({ created_at: -1 });
};

export const getPublicGalleriesService = async () => {
  // Every uploaded photograph is public.
  return Gallery.find()
    .populate("category_id")
    .sort({ created_at: -1 });
};

export const getGalleryByIdService = async (id) => {
  return Gallery.findById(id).populate("category_id");
};

export const getAllCategoriesWithGalleriesService = async () => {
  const categories = await Category.find().sort({ created_at: -1 });

  return Promise.all(
    categories.map(async (category) => {
      const galleries = await Gallery.find({
        category_id: category._id,
      }).sort({ created_at: -1 });

      return {
        _id: category._id,
        category_name: category.category_name,
        galleries: galleries.map((gallery) => ({
          _id: gallery._id,
          gallery_path: gallery.gallery,
        })),
      };
    })
  );
};

export const updateGalleryService = async (
  categoryId,
  gallery,
  galleryId
) => {
  const category = await Category.findById(categoryId);

  if (!category) {
    throw new Error("Gallery category not found");
  }

  const update = {
    category_id: categoryId,
  };

  // Preserve the existing photograph if no replacement was uploaded.
  if (gallery) {
    update.gallery = gallery;
  }

  return Gallery.findByIdAndUpdate(
    galleryId,
    update,
    { new: true, runValidators: true }
  ).populate("category_id");
};

export const deleteGalleryService = async (id) => {
  return Gallery.findByIdAndDelete(id);
};
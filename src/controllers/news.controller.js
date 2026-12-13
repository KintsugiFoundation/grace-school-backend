import {
  getAllNewsService,
  getNewsByIdService,
  createNewsService,
  updateNewsService,
  deleteNewsService,
  ensureUniqueSlug,
} from "../models/news.model.js";
import handleResponse from "../utils/handleResponse.js";

// Cloudinary storage exposes the hosted URL as file.path
const urlsOf = (req, field) => (req.files?.[field] || []).map((file) => file.path);

// Public endpoint (marketing site)
export const getPublicNews = async (req, res, next) => {
  try {
    const news = await getAllNewsService(true); // only published
    return handleResponse(res, 200, "News fetched", news);
  } catch (error) {
    next(error);
  }
};

// Dashboard endpoints
export const getAllNews = async (req, res, next) => {
  try {
    const news = await getAllNewsService(false); // all news
    return handleResponse(res, 200, "News fetched", news);
  } catch (error) {
    next(error);
  }
};

export const createNews = async (req, res, next) => {
  try {
    const { keepGallery, removeCoverImage, ...fields } = req.body;

    const payload = {
      ...fields,
      slug: await ensureUniqueSlug(fields.slug),
      coverImage: urlsOf(req, "coverImage")[0] || "",
      gallery: urlsOf(req, "gallery"),
    };

    const news = await createNewsService(payload);
    return handleResponse(res, 201, "News created", news);
  } catch (error) {
    next(error);
  }
};

export const updateNews = async (req, res, next) => {
  try {
    const existing = await getNewsByIdService(req.params.id);
    if (!existing) return handleResponse(res, 404, "News not found");

    const { keepGallery, removeCoverImage, slug, ...fields } = req.body;
    const update = { ...fields };

    // Slug is fixed once created so public links never break.
    if (!existing.slug && slug) update.slug = await ensureUniqueSlug(slug, existing._id);

    // Cover: new file replaces; explicit flag removes; otherwise unchanged.
    const newCover = urlsOf(req, "coverImage")[0];
    if (newCover) update.coverImage = newCover;
    else if (removeCoverImage === "true") update.coverImage = "";

    // Gallery: keep only URLs that already belong to this article, then add new uploads.
    const added = urlsOf(req, "gallery");
    if (keepGallery !== undefined || added.length) {
      let keep;
      try {
        keep = JSON.parse(keepGallery || "[]");
      } catch {
        keep = existing.gallery || [];
      }
      const current = existing.gallery || [];
      update.gallery = [...keep.filter((url) => current.includes(url)), ...added];
    }

    const news = await updateNewsService(req.params.id, update);
    return handleResponse(res, 200, "News updated", news);
  } catch (error) {
    next(error);
  }
};

export const deleteNews = async (req, res, next) => {
  try {
    const news = await deleteNewsService(req.params.id);
    if (!news) return handleResponse(res, 404, "News not found");
    return handleResponse(res, 200, "News deleted");
  } catch (error) {
    next(error);
  }
};

import News from "../data/createNewsTable.js";

export const getAllNewsService = async (onlyPublished = false) => {
  const filter = onlyPublished ? { status: "published" } : {};
  return await News.find(filter).sort({ publishedAt: -1, createdAt: -1 });
};

export const getNewsByIdService = async (id) => {
  return await News.findById(id);
};

// "my-title", "my-title-2", "my-title-3"...
export const ensureUniqueSlug = async (base, ignoreId = null) => {
  const root = base || "news";
  let slug = root;
  let n = 1;
  while (await News.exists({ slug, ...(ignoreId ? { _id: { $ne: ignoreId } } : {}) })) {
    n += 1;
    slug = `${root}-${n}`;
  }
  return slug;
};

export const createNewsService = async (data) => {
  const news = new News(data);
  return await news.save();
};

export const updateNewsService = async (id, data) => {
  return await News.findByIdAndUpdate(id, data, { new: true });
};

export const deleteNewsService = async (id) => {
  return await News.findByIdAndDelete(id);
};
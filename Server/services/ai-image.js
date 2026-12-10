import { createApi } from "unsplash-js";
const unsplash = createApi({ accessKey: process.env.UNSPLASH_KEY });

const DEFAULT_IMAGE_URL = "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=800&auto=format&fit=crop";

export const findingImage = async (name) => {
  try {
    const fetchPromise = unsplash.GET('/search/photos', {
      params: {
        query: {
          query: `${name} food`,
          per_page: 1,
          orientation: "landscape",
        },
      },
    });

    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error("Unsplash request timeout")), 3000)
    );

    const { data, error } = await Promise.race([fetchPromise, timeoutPromise]);
    if (error || !data?.results?.[0]?.urls?.regular) {
      return DEFAULT_IMAGE_URL;
    }
    return data.results[0].urls.regular;
  } catch (err) {
    console.warn("Unsplash image fetch failed, using fallback image:", err.message);
    return DEFAULT_IMAGE_URL;
  }
};


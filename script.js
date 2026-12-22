
document.addEventListener("DOMContentLoaded", async () => {
  const gallery = document.querySelector(".gallery");

  if (!gallery) {
    console.error("Image gallery not found!");
    return;
  }

  try {
    const response = await fetch(
      "/.netlify/functions/cloudinary-images"
    );

    if (!response.ok) {
      throw new Error("Unable to load Cloudinary images");
    }

    const data = await response.json();

    if (!Array.isArray(data.images)) {
      throw new Error("Invalid image data");
    }

    const existingImages = new Set(
      Array.from(gallery.querySelectorAll("img"))
        .map(img => img.src)
    );

    data.images.forEach(image => {
      if (!image.secure_url || existingImages.has(image.secure_url)) {
        return;
      }

      const card = document.createElement("div");
      card.className = "image-card";

      const img = document.createElement("img");
      img.src = image.secure_url;
      img.alt = "Cloudinary hosted product image";
      img.title = "Cloudinary Image";
      img.loading = "lazy";
      img.width = image.width || 500;
      img.height = image.height || 500;

      const caption = document.createElement("p");
      caption.textContent = "Cloudinary Image";

      card.appendChild(img);
      card.appendChild(caption);
      gallery.appendChild(card);
    });

    console.log("Cloudinary images loaded:", data.images.length);

  } catch (error) {
    console.error("Image loading error:", error);
  }
});

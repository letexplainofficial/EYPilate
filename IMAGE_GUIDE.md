# 📸 Image & Video Management Guide

## Quick Reference: File Locations

All images and videos go in the **`assets/`** folder.

| File | Purpose | Recommended Size |
|------|---------|-----------------|
| `hero.png` | Hero background (fallback if no video) | 1920×1080px |
| `hero-video.mp4` | Hero background video | 1920×1080, under 15MB |
| `caformer.png` | Product 1 image | 800×600px landscape |
| `foldable.png` | Product 2 image | 800×600px landscape |
| `anatomy.png` | Reformer detail image | 800×600px |

---

## 🎬 How to Add the Hero Video

1. Record/export your video as **MP4** (H.264 codec works best)
2. Keep it under **15MB** for fast loading
3. Save it as `assets/hero-video.mp4`
4. **That's it!** The page auto-plays it muted & looping

> If no video file exists, the page gracefully shows `hero.png` instead.

---

## 🖼️ How to Replace an Existing Image

Just replace the file in `assets/` with the same filename:
- Example: Replace `assets/caformer.png` with your new photo, keeping the same name
- Refresh the browser — done!

---

## ➕ How to Add a New Product

Open `page2.html`, find the comment `<!-- ➕ ADD MORE PRODUCTS HERE -->`, and paste this block:

```html
<div class="product-card">
    <div class="product-image">
        <img src="assets/YOUR-IMAGE.png" alt="Your Product Name">
        <div class="material-tags">
            <span>Material Type</span>
        </div>
    </div>
    <div class="product-info">
        <h3>Your Product Name</h3>
        <p>Your product description goes here.</p>
        <ul class="feature-list">
            <li>Feature 1</li>
            <li>Feature 2</li>
            <li>Feature 3</li>
        </ul>
        <a href="#quote" class="btn btn-outline mt-1">Check Availability & Pricing</a>
    </div>
</div>
```

Replace `YOUR-IMAGE.png`, the product name, description, and features.

---

## 💡 Tips

- **Formats**: Use `.png`, `.jpg`, or `.webp`
- **Compression**: Use [TinyPNG](https://tinypng.com) to compress images before uploading
- **Video**: Shorter videos (10-30 seconds) work best for hero backgrounds
- **Consistency**: Keep all product images same aspect ratio for clean grid layout

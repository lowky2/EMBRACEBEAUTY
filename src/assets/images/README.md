# 📁 Images Organization Guide

This folder contains all the images for your EMBRACE-BEAUTY website.

## 📂 Folder Structure

### 🖼️ **gallery/**
- **Purpose**: Gallery page images (portfolio showcase)
- **Current images**: 10 gallery images from Supabase
- **File types**: JPG, PNG
- **Recommended**: High-quality, optimized images

### 🎬 **hero/**
- **Purpose**: Hero section images and overlays
- **Current images**: Hero overlay image
- **File types**: PNG (with transparency)
- **Recommended**: High-resolution, optimized for web

### 🎨 **portfolio/**
- **Purpose**: Portfolio grid and service images
- **Current images**: 3 service category images
- **File types**: JPG
- **Recommended**: Professional beauty/makeup images

### 👩‍🎨 **about/**
- **Purpose**: About artist section images
- **Current images**: Artist photos and signature
- **File types**: JPG, PNG
- **Recommended**: Professional headshots, behind-the-scenes

### 🏷️ **logos/**
- **Purpose**: Brand logos and signatures
- **Current images**: Navigation logo, footer logo
- **File types**: PNG (with transparency)
- **Recommended**: High-quality vector-based logos

### 🛍️ **products/**
- **Purpose**: Product showcase images
- **Current images**: Makeup brushes, cosmetic products
- **File types**: JPG
- **Recommended**: Product photography, lifestyle shots

## 📥 **How to Add New Images**

1. **Download** images from Supabase or your local files
2. **Optimize** images for web (compress, resize if needed)
3. **Place** in appropriate folder
4. **Update** your component code to use local paths

## 🔄 **Converting from Supabase to Local**

### Before (Supabase):
```tsx
src="https://slelguoygbfzlpxfs.supabase.co/storage/v1/object/public/document-uploads/image.jpg"
```

### After (Local):
```tsx
import localImage from '@/assets/images/gallery/image.jpg'
// or
src="/src/assets/images/gallery/image.jpg"
```

## 📏 **Image Guidelines**

- **Hero images**: 1920x1080px or larger
- **Gallery images**: 800x600px or similar aspect ratios
- **Logos**: PNG with transparency, scalable
- **File sizes**: Keep under 500KB for optimal performance
- **Formats**: JPG for photos, PNG for graphics with transparency

## 🚀 **Benefits of Local Images**

- ✅ **Faster loading** (no external requests)
- ✅ **Better control** over image quality
- ✅ **Easier management** and organization
- ✅ **No dependency** on external services
- ✅ **Version control** for image changes

---
*Last updated: August 30, 2025*



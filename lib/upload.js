import imageCompression from 'browser-image-compression'

const CLOUD = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
const PRESET = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET

// Shrinks phone photos (often 4-5 MB) to about 300 KB, then uploads to Cloudinary (free, no card needed)
export async function uploadImage(file, folder = 'products') {
  const small = await imageCompression(file, {
    maxSizeMB: 0.4, maxWidthOrHeight: 1600, useWebWorker: true, fileType: 'image/webp',
  })
  const fd = new FormData()
  fd.append('file', small)
  fd.append('upload_preset', PRESET)
  fd.append('folder', `amaiba/${folder}`)
  const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD}/image/upload`, { method: 'POST', body: fd })
  if (!res.ok) throw new Error('upload failed')
  return (await res.json()).secure_url
}

// Cloudinary free uploads cannot be deleted from the browser; old photos just stay in the library
export async function deleteImage() {}

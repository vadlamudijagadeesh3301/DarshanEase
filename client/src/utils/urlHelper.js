/**
 * Normalizes image URLs, specifically converting Google Image Search result URLs
 * and Google Drive shareable links to direct image URLs that can be rendered in <img> tags.
 * 
 * @param {string} url - The input URL string
 * @returns {string} The normalized direct image URL
 */
export const normalizeImageUrl = (url) => {
  if (!url) return "";
  
  const trimmed = url.trim();

  // Handle data URIs directly
  if (trimmed.startsWith("data:image/")) {
    return trimmed;
  }

  try {
    const parsedUrl = new URL(trimmed);
    
    // 1. Google Image Search URL (e.g., google.com/imgres?imgurl=...)
    if (parsedUrl.hostname.includes("google.") && parsedUrl.pathname.includes("/imgres")) {
      const imgurl = parsedUrl.searchParams.get("imgurl");
      if (imgurl) {
        return decodeURIComponent(imgurl);
      }
    }
    
    // 2. Google Drive shareable/preview link
    // E.g., drive.google.com/file/d/FILE_ID/view?usp=sharing
    // or drive.google.com/open?id=FILE_ID
    if (parsedUrl.hostname.includes("drive.google.com")) {
      let fileId = "";
      if (parsedUrl.pathname.includes("/file/d/")) {
        const parts = parsedUrl.pathname.split("/");
        const idx = parts.indexOf("d");
        if (idx !== -1 && parts[idx + 1]) {
          fileId = parts[idx + 1];
        }
      } else {
        fileId = parsedUrl.searchParams.get("id");
      }
      
      if (fileId) {
        return `https://lh3.googleusercontent.com/d/${fileId}`;
      }
    }
  } catch (e) {
    // Not a valid URL or parsing failed, return original trimmed string
  }
  
  return trimmed;
};

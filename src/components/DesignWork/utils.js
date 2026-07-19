export function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function isValidUrl(string) {
  try {
    const url = new URL(string);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

export function validateDesignForm({ title, images }) {
  if (!title?.trim()) {
    return 'Please enter a design project title.';
  }
  if (!images || images.length === 0) {
    return 'Please add at least one project image.';
  }
  return null;
}

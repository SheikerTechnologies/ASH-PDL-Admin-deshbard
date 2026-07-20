import axiosInstance from './axios';

export async function uploadImage(file) {
  const formData = new FormData();
  formData.append('image', file);

  const { data } = await axiosInstance.post('/upload-image', formData);

  return data.file.url;
}

export async function uploadPdf(file) {
  const formData = new FormData();
  formData.append('pdf', file);

  const { data } = await axiosInstance.post('/upload-pdf', formData);

  return data.file.url;
}

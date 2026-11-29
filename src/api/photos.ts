import axios from "axios";

export interface UploadPayload {
  file: File;
  name: string;
  caption: string;
  website: string; // campo trampa antispam: debe llegar vacío
}

// TEMPORAL: simula el envío. Se reemplazará por un POST a la API de NestJS.
export async function uploadPhoto(_payload: UploadPayload): Promise<void> {
  const formData = new FormData();

  // Debe coincidir con FileInterceptor('file')
  formData.append("file", _payload.file);

  // Deben coincidir con las propiedades de CreatePhotoDto
  formData.append("name", _payload.name);
  formData.append("caption", _payload.caption);

  // Campo trampa antispam
  formData.append("website", _payload.website);

  formData.append("source", _payload.source);

  const response = await axios.post("http://localhost:3000/photos", formData);

  console.log(response.data);
  await new Promise((resolve) => setTimeout(resolve, 1200));
}

import type { PhotoSource } from "../types";

export interface UploadPayload {
  file: File;
  name: string;
  caption: string;
  source: PhotoSource;
  website: string; // campo trampa antispam: debe llegar vacío
}

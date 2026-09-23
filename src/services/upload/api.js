import axios from 'axios';
import HttpHelpers from '../helpers';


export const resolveFileType = (mimetypeOrExt = '') => {
  const str = String(mimetypeOrExt).toLowerCase();
  if (
    str.startsWith('image/') ||
    ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg', 'bmp', 'tiff', 'ico'].some((ext) =>
      str.endsWith(ext) || str === ext
    )
  ) {
    return 'image';
  }
  if (str === 'application/pdf' || str.endsWith('.pdf') || str === 'pdf') {
    return 'pdf';
  }
  if (
    str.includes('word') ||
    str.includes('document') ||
    str.includes('sheet') ||
    str.includes('excel') ||
    str.includes('presentation') ||
    str.includes('powerpoint') ||
    str.includes('text') ||
    ['doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'txt', 'csv'].some((ext) =>
      str.endsWith(ext) || str === ext
    )
  ) {
    return 'document';
  }
  return 'other';
};


const normalizeFolder = (folder = 'clinics-erb') => {
  if (!folder) return 'clinics-erb';
  if (folder.startsWith('clinics-erb')) return folder;
  return `clinics-erb/${folder.replace(/^\/+/, '')}`;
};

const UploadApiEndpoints = {
 
  getUploadSignature: async (params = {}) => {
    const folder = normalizeFolder(params.folder);
    const response = await HttpHelpers.authenticatedAxios.get('uploads/signature', {
      params: { folder },
    });
    return response.data?.data || response.data;
  },

 
  uploadDirectToCloudinary: async (file, optionsOrSignatureData = {}, onProgressCallback) => {
    let signatureData;
    let signal;
    let onProgress = onProgressCallback;

    if (optionsOrSignatureData.signature && optionsOrSignatureData.timestamp) {
      signatureData = optionsOrSignatureData;
    } else {
      const folder = normalizeFolder(optionsOrSignatureData.folder);
      signal = optionsOrSignatureData.signal;
      if (optionsOrSignatureData.onProgress) {
        onProgress = optionsOrSignatureData.onProgress;
      }
      signatureData = await UploadApiEndpoints.getUploadSignature({ folder });
    }

    const { signature, timestamp, apiKey, cloudName, folder } = signatureData;

    const formData = new FormData();
    formData.append('file', file);
    formData.append('api_key', apiKey);
    formData.append('timestamp', String(timestamp));
    formData.append('signature', signature);
    if (folder) {
      formData.append('folder', folder);
    }

    const resourceType = optionsOrSignatureData.resourceType || 'auto';
    const uploadUrl = `https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`;

    // Plain axios call with no auth headers
    const response = await axios.post(uploadUrl, formData, {
      signal,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: (progressEvent) => {
        if (onProgress && progressEvent.total) {
          const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          onProgress(percent);
        }
      },
    });

    const res = response.data;
    const originalName = file.name || res.original_filename || 'file';
    const mimeOrExt = file.type || res.format || '';
    const resolvedType = resolveFileType(mimeOrExt);
    const resolvedSize = res.bytes || file.size || 0;
    const secureUrl = res.secure_url || res.url;
    const publicId = res.public_id;
    const finalResourceType = res.resource_type || (resourceType !== 'auto' ? resourceType : 'image');

    return {
      name: originalName,
      fileName: originalName,
      url: secureUrl,
      publicId,
      resourceType: finalResourceType,
      type: resolvedType,
      fileType: resolvedType,
      size: resolvedSize,
      fileSize: resolvedSize,
    };
  },

 
  uploadFile: async (file, folder = 'clinics-erb', onProgress) => {
    return await UploadApiEndpoints.uploadDirectToCloudinary(file, { folder, onProgress });
  },
};

export default UploadApiEndpoints;

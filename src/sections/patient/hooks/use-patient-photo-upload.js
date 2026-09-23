import { useState, useCallback, useRef, useEffect } from 'react';
import { useSnackbar } from 'notistack';
import UploadApiEndpoints from 'src/services/upload';

/**
 * Dedicated hook for Patient photo direct upload.
 * Uploads directly to Cloudinary upon selection, tracks progress,
 * and manages preview and metadata for plain JSON form submission.
 */
export default function usePatientPhotoUpload(initialPhoto = null) {
  const { enqueueSnackbar } = useSnackbar();
  const [photoData, setPhotoData] = useState(initialPhoto);
  const [preview, setPreview] = useState(null);
  const [progress, setProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState(null);

  const abortControllerRef = useRef(null);

  // Sync initialPhoto when it changes (e.g. edit mode opening)
  useEffect(() => {
    if (initialPhoto) {
      setPhotoData(initialPhoto);
      const url =
        typeof initialPhoto === 'string'
          ? initialPhoto
          : initialPhoto.url || initialPhoto.preview || null;
      setPreview(url);
    } else {
      setPhotoData(null);
      setPreview(null);
    }
    setProgress(0);
    setIsUploading(false);
    setError(null);
  }, [initialPhoto]);

  const handleDropPhoto = useCallback(
    async (acceptedFiles) => {
      const file = acceptedFiles[0];
      if (!file) return;

      // Abort previous upload if running
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }

      // Create local preview immediately
      const objectUrl = URL.createObjectURL(file);
      setPreview(objectUrl);
      setIsUploading(true);
      setProgress(0);
      setError(null);

      const controller = new AbortController();
      abortControllerRef.current = controller;

      try {
        const metadata = await UploadApiEndpoints.uploadDirectToCloudinary(file, {
          folder: 'patients',
          resourceType: 'image',
          signal: controller.signal,
          onProgress: (percent) => {
            setProgress(percent);
          },
        });

        // Store clean metadata for submission
        setPhotoData({
          url: metadata.url,
          publicId: metadata.publicId,
        });
        setPreview(metadata.url);
        setProgress(100);
      } catch (err) {
        if (err.name === 'CanceledError' || err.message === 'canceled') {
          return;
        }
        const errorMsg =
          err?.response?.data?.error?.message ||
          err?.response?.data?.message ||
          err?.message ||
          'Failed to upload patient photo';

        setError(errorMsg);
        enqueueSnackbar(errorMsg, { variant: 'error' });
      } finally {
        setIsUploading(false);
        abortControllerRef.current = null;
      }
    },
    [enqueueSnackbar]
  );

  const handleRemovePhoto = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setPhotoData(null);
    setPreview(null);
    setProgress(0);
    setIsUploading(false);
    setError(null);
  }, []);

  const reset = useCallback(() => {
    handleRemovePhoto();
  }, [handleRemovePhoto]);

  return {
    photoData,
    photoPreview: preview,
    progress,
    isUploading,
    error,
    handleDropPhoto,
    handleRemovePhoto,
    setPhotoData,
    reset,
  };
}

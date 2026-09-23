import { useState, useCallback, useRef, useEffect } from 'react';
import { useSnackbar } from 'notistack';
import UploadApiEndpoints from 'src/services/upload';

/**
 * Dedicated hook for Expense receipt image direct upload.
 * Uploads directly to Cloudinary upon selection, tracks progress,
 * and manages preview and metadata for plain JSON form submission.
 */
export default function useExpenseReceiptUpload(initialReceipt = null) {
  const { enqueueSnackbar } = useSnackbar();
  const [receiptData, setReceiptData] = useState(initialReceipt);
  const [preview, setPreview] = useState(null);
  const [progress, setProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState(null);

  const abortControllerRef = useRef(null);

  // Sync initialReceipt when it changes (e.g. edit mode opening)
  useEffect(() => {
    if (initialReceipt) {
      setReceiptData(initialReceipt);
      const url =
        typeof initialReceipt === 'string'
          ? initialReceipt
          : initialReceipt.url || initialReceipt.preview || null;
      setPreview(url);
    } else {
      setReceiptData(null);
      setPreview(null);
    }
    setProgress(0);
    setIsUploading(false);
    setError(null);
  }, [initialReceipt]);

  const handleDropReceiptImage = useCallback(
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
          folder: 'expenses',
          resourceType: 'image',
          signal: controller.signal,
          onProgress: (percent) => {
            setProgress(percent);
          },
        });

        // Store clean metadata for JSON submission
        setReceiptData({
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
          'Failed to upload receipt image';

        setError(errorMsg);
        enqueueSnackbar(errorMsg, { variant: 'error' });
      } finally {
        setIsUploading(false);
        abortControllerRef.current = null;
      }
    },
    [enqueueSnackbar]
  );

  const handleRemoveReceiptImage = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setReceiptData(null);
    setPreview(null);
    setProgress(0);
    setIsUploading(false);
    setError(null);
  }, []);

  const reset = useCallback(() => {
    handleRemoveReceiptImage();
  }, [handleRemoveReceiptImage]);

  return {
    receiptData,
    receiptImagePreview: preview,
    progress,
    isUploading,
    error,
    handleDropReceiptImage,
    handleRemoveReceiptImage,
    setReceiptData,
    reset,
  };
}

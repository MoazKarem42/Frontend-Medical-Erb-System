import { useState, useCallback, useRef } from 'react';
import { useSnackbar } from 'notistack';
import UploadApiEndpoints from 'src/services/upload';

/**
 * Dedicated hook for Medical Records attachments upload.
 * Manages background direct upload to Cloudinary upon file selection,
 * tracks per-file progress, and produces clean JSON metadata for form submission.
 */
export default function useAttachmentsUpload({ maxFiles = 10, existingCount = 0 } = {}) {
  const { enqueueSnackbar } = useSnackbar();
  const [attachments, setAttachments] = useState([]);
  const abortControllersRef = useRef(new Map());

  const isUploading = attachments.some((item) => item.status === 'uploading');

  const updateAttachment = useCallback((id, patch) => {
    setAttachments((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
  }, []);

  const uploadFile = useCallback(
    async (id, file) => {
      const controller = new AbortController();
      abortControllersRef.current.set(id, controller);

      try {
        const metadata = await UploadApiEndpoints.uploadDirectToCloudinary(file, {
          folder: 'clinics-erb/medical-records',
          resourceType: 'auto',
          signal: controller.signal,
          onProgress: (percent) => {
            updateAttachment(id, { progress: percent });
          },
        });

        updateAttachment(id, {
          status: 'success',
          progress: 100,
          url: metadata.url,
          publicId: metadata.publicId,
          name: metadata.name || metadata.fileName,
          fileName: metadata.fileName || metadata.name,
          size: metadata.size || metadata.fileSize,
          fileSize: metadata.fileSize || metadata.size,
          type: metadata.type || metadata.fileType,
          fileType: metadata.fileType || metadata.type,
          resourceType: metadata.resourceType || 'image',
        });
      } catch (error) {
        if (error.name === 'CanceledError' || error.message === 'canceled') {
          // Upload canceled by user
          return;
        }
        const errorMsg =
          error?.response?.data?.error?.message ||
          error?.response?.data?.message ||
          error?.message ||
          'Failed to upload file';

        updateAttachment(id, {
          status: 'error',
          error: errorMsg,
          progress: 0,
        });

        enqueueSnackbar(`${file.name}: ${errorMsg}`, { variant: 'error' });
      } finally {
        abortControllersRef.current.delete(id);
      }
    },
    [enqueueSnackbar, updateAttachment]
  );

  const handleDrop = useCallback(
    (acceptedFiles) => {
      const currentTotal = existingCount + attachments.length;
      const availableSlots = maxFiles - currentTotal;

      if (availableSlots <= 0) {
        enqueueSnackbar(`Maximum ${maxFiles} attachments allowed.`, { variant: 'warning' });
        return;
      }

      const filesToProcess = acceptedFiles.slice(0, availableSlots);
      if (filesToProcess.length < acceptedFiles.length) {
        enqueueSnackbar(`Only ${filesToProcess.length} file(s) added due to maximum limit.`, {
          variant: 'info',
        });
      }

      const newItems = filesToProcess.map((file) => {
        const id = `att-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        return {
          id,
          file,
          name: file.name,
          size: file.size,
          type: file.type,
          progress: 0,
          status: 'uploading',
          url: null,
          publicId: null,
        };
      });

      setAttachments((prev) => [...prev, ...newItems]);

      // Start upload immediately for each file
      newItems.forEach((item) => {
        uploadFile(item.id, item.file);
      });
    },
    [attachments.length, existingCount, maxFiles, enqueueSnackbar, uploadFile]
  );

  const handleRemoveFile = useCallback((idOrItem) => {
    const id = typeof idOrItem === 'string' ? idOrItem : idOrItem.id || idOrItem._id;
    if (abortControllersRef.current.has(id)) {
      abortControllersRef.current.get(id).abort();
      abortControllersRef.current.delete(id);
    }
    setAttachments((prev) => prev.filter((item) => item.id !== id && item !== idOrItem));
  }, []);

  const handleRemoveAllFiles = useCallback(() => {
    abortControllersRef.current.forEach((controller) => controller.abort());
    abortControllersRef.current.clear();
    setAttachments([]);
  }, []);

  const handleRetry = useCallback(
    (id) => {
      const item = attachments.find((a) => a.id === id);
      if (item && item.file) {
        updateAttachment(id, { status: 'uploading', progress: 0, error: null });
        uploadFile(id, item.file);
      }
    },
    [attachments, updateAttachment, uploadFile]
  );

  const getUploadedMetadata = useCallback(() => {
    return attachments
      .filter((item) => item.status === 'success' && item.url)
      .map((item) => ({
        url: item.url,
        publicId: item.publicId || '',
        name: item.fileName || item.name || 'Attachment',
        fileName: item.fileName || item.name || 'Attachment',
        size: item.fileSize || item.size || 0,
        fileSize: item.fileSize || item.size || 0,
        type: item.fileType || item.type || 'other',
        fileType: item.fileType || item.type || 'other',
        resourceType: item.resourceType || 'image',
      }));
  }, [attachments]);

  const reset = useCallback(() => {
    handleRemoveAllFiles();
  }, [handleRemoveAllFiles]);

  return {
    attachments,
    isUploading,
    handleDrop,
    handleRemoveFile,
    handleRemoveAllFiles,
    handleRetry,
    getUploadedMetadata,
    reset,
  };
}

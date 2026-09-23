import { useMutation } from '@tanstack/react-query';
import UploadApiEndpoints from './api';

export function useDirectUploadMutation() {
  return useMutation({
    mutationFn: ({ file, folder, onProgress }) =>
      UploadApiEndpoints.uploadFile(file, folder, onProgress),
  });
}

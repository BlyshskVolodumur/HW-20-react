import { useState, useCallback } from 'react';

/**
 * Custom hook that manages the "selected image" state used to open/close
 * the Modal component.
 *
 * @returns {{
 *   selectedImage: object|null,
 *   openModal: (image: object) => void,
 *   closeModal: () => void,
 * }}
 */
export function useModal() {
  const [selectedImage, setSelectedImage] = useState(null);

  const openModal = useCallback(image => {
    setSelectedImage(image);
  }, []);

  const closeModal = useCallback(() => {
    setSelectedImage(null);
  }, []);

  return { selectedImage, openModal, closeModal };
}

import { useMemo } from 'react';

import Searchbar from './components/Searchbar/Searchbar.jsx';
import ImageGallery from './components/ImageGallery/ImageGallery.jsx';
import Loader from './components/Loader/Loader.jsx';
import Button from './components/Button/Button.jsx';
import Modal from './components/Modal/Modal.jsx';
import { useImageSearch } from './hooks/useImageSearch.js';
import { useModal } from './hooks/useModal.js';

function App() {
  const { images, totalHits, isLoading, search, loadMore } = useImageSearch();
  const { selectedImage, openModal, closeModal } = useModal();

  const showLoadMoreButton = useMemo(
    () => images.length > 0 && images.length < totalHits && !isLoading,
    [images.length, totalHits, isLoading]
  );

  return (
    <div className="app">
      <Searchbar onSubmit={search} />

      <ImageGallery images={images} onImageClick={openModal} />

      {isLoading && <Loader />}

      {showLoadMoreButton && <Button onClick={loadMore} />}

      {selectedImage && <Modal image={selectedImage} onClose={closeModal} />}
    </div>
  );
}

export default App;

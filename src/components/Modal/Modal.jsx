import { memo, useMemo } from 'react';
import { createPortal } from 'react-dom';
import PropTypes from 'prop-types';
import { useKeydown } from '../../hooks/useKeydown.js';

const modalRoot = document.getElementById('root');

function Modal({ image, onClose }) {
  useKeydown('Escape', onClose);

  const handleOverlayClick = e => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const altText = useMemo(() => image.tags || 'image', [image.tags]);

  return createPortal(
    <div className="overlay" onClick={handleOverlayClick}>
      <div className="modal">
        <img src={image.largeImageURL} alt={altText} />
      </div>
    </div>,
    modalRoot
  );
}

Modal.propTypes = {
  image: PropTypes.shape({
    largeImageURL: PropTypes.string.isRequired,
    tags: PropTypes.string,
  }).isRequired,
  onClose: PropTypes.func.isRequired,
};

export default memo(Modal);

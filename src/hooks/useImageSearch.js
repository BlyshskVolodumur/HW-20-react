import { useReducer, useEffect, useCallback } from 'react';
import { toast } from 'react-toastify';
import { fetchImages } from '../services/pixabay-api.js';

const initialState = {
  query: '',
  page: 1,
  images: [],
  totalHits: 0,
  isLoading: false,
  error: null,
};

function reducer(state, action) {
  switch (action.type) {
    case 'SEARCH':
      // New keyword -> reset everything and start from page 1
      return { ...initialState, query: action.payload };

    case 'LOAD_MORE':
      return { ...state, page: state.page + 1 };

    case 'FETCH_START':
      return { ...state, isLoading: true, error: null };

    case 'FETCH_SUCCESS':
      return {
        ...state,
        isLoading: false,
        images:
          state.page === 1
            ? action.payload.images
            : [...state.images, ...action.payload.images],
        totalHits: action.payload.totalHits,
      };

    case 'FETCH_ERROR':
      return { ...state, isLoading: false, error: action.payload };

    default:
      throw new Error(`Unknown action type: ${action.type}`);
  }
}

/**
 * Custom hook that encapsulates all image-search logic (state machine via
 * useReducer + side effect that talks to the Pixabay API).
 *
 * @returns {{
 *   query: string,
 *   page: number,
 *   images: Array,
 *   totalHits: number,
 *   isLoading: boolean,
 *   error: string|null,
 *   search: (query: string) => void,
 *   loadMore: () => void,
 * }}
 */
export function useImageSearch() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { query, page } = state;

  useEffect(() => {
    if (!query) {
      return;
    }

    let cancelled = false;

    async function getImages() {
      dispatch({ type: 'FETCH_START' });

      try {
        const { images, totalHits } = await fetchImages(query, page);

        if (cancelled) {
          return;
        }

        if (images.length === 0 && page === 1) {
          toast.info('No images found for your request.');
        }

        dispatch({ type: 'FETCH_SUCCESS', payload: { images, totalHits } });
      } catch (error) {
        if (!cancelled) {
          dispatch({ type: 'FETCH_ERROR', payload: error.message });
          toast.error('Something went wrong while fetching images.');
        }
      }
    }

    getImages();

    return () => {
      cancelled = true;
    };
  }, [query, page]);

  const search = useCallback(newQuery => {
    dispatch({ type: 'SEARCH', payload: newQuery });
  }, []);

  const loadMore = useCallback(() => {
    dispatch({ type: 'LOAD_MORE' });
  }, []);

  return { ...state, search, loadMore };
}

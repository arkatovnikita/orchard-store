import { Product } from '../types/Product';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { useToast } from '../context/ToastContext';

export const useProductActions = (product: Product) => {
  const { addToCart, removeFromCart, isInCart } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();
  const { showToast } = useToast();

  const inCart = isInCart(product.itemId);
  const favorite = isFavorite(product.itemId);

  const handleToggleCart = () => {
    if (inCart) {
      removeFromCart(product.itemId);
      showToast(`${product.name} removed from cart`);

      return;
    }

    addToCart(product);
    showToast(`${product.name} added to cart`, {
      label: 'View cart',
      to: '/cart',
    });
  };

  const handleToggleFavorite = () => {
    toggleFavorite(product);

    if (favorite) {
      showToast('Removed from favorites');
    } else {
      showToast('Added to favorites', { label: 'View', to: '/favorites' });
    }
  };

  return { inCart, favorite, handleToggleCart, handleToggleFavorite };
};

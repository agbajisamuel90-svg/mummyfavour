import { createContext, useContext, useState, ReactNode, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import { Product } from '../data/mockData';
import { supabase } from '../lib/supabase';

interface CartItem extends Product {
  cartId: string;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

interface ShopContextType {
  products: Product[];
  cart: CartItem[];
  wishlist: string[]; // array of product IDs
  addToCart: (product: Product, size: string, color: string, quantity: number) => void;
  removeFromCart: (cartId: string) => void;
  updateCartQuantity: (cartId: string, quantity: number) => void;
  toggleWishlist: (productId: string) => void;
  cartTotal: number;
  cartCount: number;
  clearCart: () => void;
  addProduct: (product: Omit<Product, 'id'>) => Promise<void>;
  updateProduct: (id: string, product: Partial<Product>) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export function ShopProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Map DB object to Product type
  const mapProduct = (data: any): Product => ({
    id: data.id,
    name: data.name,
    description: data.description,
    price: data.price,
    currency: data.currency as '₦',
    images: data.images || [],
    category: data.category as any,
    gender: data.gender as any,
    ageGroup: data.age_group || [],
    sizes: data.sizes || [],
    colors: data.colors || [],
    isFeatured: data.is_featured,
    isNewArrival: data.is_new_arrival,
    stock: data.stock
  });

  const fetchProducts = useCallback(async () => {
    if (!supabase) return;
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });
        
      if (error) throw error;
      
      if (data) {
        setProducts(data.map(mapProduct));
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      toast.error('Failed to load products');
    }
  }, []);

  // Set up real-time subscription
  useEffect(() => {
    if (!supabase) return;
    
    // Initial fetch
    fetchProducts();
    
    // Realtime channel
    const channel = supabase.channel('products_channel')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'products' }, (payload) => {
        if (payload.eventType === 'INSERT') {
          setProducts(prev => [mapProduct(payload.new), ...prev]);
        } else if (payload.eventType === 'UPDATE') {
          setProducts(prev => prev.map(p => p.id === payload.new.id ? mapProduct(payload.new) : p));
        } else if (payload.eventType === 'DELETE') {
          setProducts(prev => prev.filter(p => p.id !== payload.old.id));
          // Clean cart & wishlist
          setCart(prev => prev.filter(c => c.id !== payload.old.id));
          setWishlist(prev => prev.filter(w => w !== payload.old.id));
        }
      })
      .subscribe();
      
    return () => {
      supabase.removeChannel(channel);
    };
  }, [fetchProducts]);

  // Load cart/wishlist from localstorage
  useEffect(() => {
    const savedCart = localStorage.getItem('mf_cart');
    const savedWishlist = localStorage.getItem('mf_wishlist');
    
    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
    
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('mf_cart', JSON.stringify(cart));
    }
  }, [cart, isLoading]);

  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('mf_wishlist', JSON.stringify(wishlist));
    }
  }, [wishlist, isLoading]);

  const addProduct = async (productData: Omit<Product, 'id'>) => {
    if (!supabase) {
      toast.error("Supabase is not configured yet.");
      return;
    }
    try {
      const { error } = await supabase.from('products').insert([{
        name: productData.name,
        description: productData.description,
        price: productData.price,
        currency: productData.currency,
        images: productData.images,
        category: productData.category,
        gender: productData.gender,
        age_group: productData.ageGroup,
        sizes: productData.sizes,
        colors: productData.colors,
        is_featured: productData.isFeatured,
        is_new_arrival: productData.isNewArrival,
        stock: productData.stock
      }]);
      
      if (error) throw error;
      toast.success("Product added successfully");
    } catch (error: any) {
      console.error(error);
      toast.error(`Error adding product: ${error.message}`);
      throw error;
    }
  };

  const updateProduct = async (id: string, productData: Partial<Product>) => {
    if (!supabase) {
      toast.error("Supabase is not configured yet.");
      return;
    }
    try {
      const payload: any = {};
      if (productData.name !== undefined) payload.name = productData.name;
      if (productData.description !== undefined) payload.description = productData.description;
      if (productData.price !== undefined) payload.price = productData.price;
      if (productData.currency !== undefined) payload.currency = productData.currency;
      if (productData.images !== undefined) payload.images = productData.images;
      if (productData.category !== undefined) payload.category = productData.category;
      if (productData.gender !== undefined) payload.gender = productData.gender;
      if (productData.ageGroup !== undefined) payload.age_group = productData.ageGroup;
      if (productData.sizes !== undefined) payload.sizes = productData.sizes;
      if (productData.colors !== undefined) payload.colors = productData.colors;
      if (productData.isFeatured !== undefined) payload.is_featured = productData.isFeatured;
      if (productData.isNewArrival !== undefined) payload.is_new_arrival = productData.isNewArrival;
      if (productData.stock !== undefined) payload.stock = productData.stock;

      const { error } = await supabase.from('products').update(payload).eq('id', id);
      if (error) throw error;
      
      toast.success("Product updated successfully");
    } catch (error: any) {
      console.error(error);
      toast.error(`Error updating product: ${error.message}`);
      throw error;
    }
  };

  const deleteProduct = async (id: string) => {
    if (!supabase) {
      toast.error("Supabase is not configured yet.");
      return;
    }
    try {
      const { error } = await supabase.from('products').delete().eq('id', id);
      if (error) throw error;
      toast.success("Product deleted successfully");
    } catch (error: any) {
      console.error(error);
      toast.error(`Error deleting product: ${error.message}`);
      throw error;
    }
  };

  const addToCart = (product: Product, size: string, color: string, quantity: number) => {
    const existingKey = cart.findIndex(
      item => item.id === product.id && item.selectedSize === size && item.selectedColor === color
    );
    
    if (existingKey >= 0) {
      toast.success(`Updated quantity for ${product.name}`);
    } else {
      toast.success(`Added ${product.name} to cart`);
    }

    setCart(prev => {
      const idx = prev.findIndex(
        item => item.id === product.id && item.selectedSize === size && item.selectedColor === color
      );
      
      if (idx >= 0) {
        const newCart = [...prev];
        newCart[idx].quantity += quantity;
        return newCart;
      }

      return [...prev, { 
        ...product, 
        cartId: `${product.id}-${size}-${color}-${crypto.randomUUID()}`,
        selectedSize: size, 
        selectedColor: color, 
        quantity 
      }];
    });
  };

  const removeFromCart = (cartId: string) => {
    setCart(prev => prev.filter(item => item.cartId !== cartId));
    toast.success("Item removed from cart");
  };

  const updateCartQuantity = (cartId: string, quantity: number) => {
    if (quantity < 1) return;
    setCart(prev => prev.map(item => item.cartId === cartId ? { ...item, quantity } : item));
  };

  const toggleWishlist = (productId: string) => {
    if (wishlist.includes(productId)) {
      toast.success("Removed from wishlist");
    } else {
      toast.success("Added to wishlist");
    }
    
    setWishlist(prev => {
      if (prev.includes(productId)) {
        return prev.filter(id => id !== productId);
      } else {
        return [...prev, productId];
      }
    });
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  return (
    <ShopContext.Provider value={{
      products,
      cart,
      wishlist,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      toggleWishlist,
      cartTotal,
      cartCount,
      clearCart,
      addProduct,
      updateProduct,
      deleteProduct
    }}>
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const context = useContext(ShopContext);
  if (context === undefined) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
}

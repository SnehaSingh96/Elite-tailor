import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

interface Product {
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  category?: string;
  available?: boolean;
  createdAt?: Date;
}

export const addProduct = async (product: Product) => {
  try {
    // Add timestamp to the product data
    const productWithTimestamp = {
      ...product,
      createdAt: serverTimestamp(),
      available: product.available ?? true // Default to true if not specified
    };

    // Reference to the products collection
    const productsRef = collection(db, 'products');
    
    // Add the product to Firestore
    const docRef = await addDoc(productsRef, productWithTimestamp);
    
    return {
      success: true,
      productId: docRef.id,
      message: 'Product added successfully'
    };
  } catch (error) {
    console.error('Error adding product:', error);
    throw new Error('Failed to add product. Please try again.');
  }
}; 
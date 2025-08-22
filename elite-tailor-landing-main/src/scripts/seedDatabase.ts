import { db } from '../config/firebase';
import { collection, addDoc, doc, setDoc } from 'firebase/firestore';

const seedDatabase = async () => {
  try {
    // Add sample products
    const productsRef = collection(db, 'products');
    const products = [
      {
        name: 'Classic Suit',
        description: 'A timeless three-piece suit perfect for formal occasions',
        price: 999.99,
        category: 'Suits',
        imageUrl: '/images/products/classic-suit.jpg',
        available: true
      },
      {
        name: 'Casual Blazer',
        description: 'Comfortable and stylish blazer for everyday wear',
        price: 299.99,
        category: 'Blazers',
        imageUrl: '/images/products/casual-blazer.jpg',
        available: true
      },
      {
        name: 'Formal Shirt',
        description: 'Crisp white formal shirt with premium cotton',
        price: 79.99,
        category: 'Shirts',
        imageUrl: '/images/products/formal-shirt.jpg',
        available: true
      },
      {
        name: 'Custom Trousers',
        description: 'Perfectly fitted trousers made to measure',
        price: 149.99,
        category: 'Trousers',
        imageUrl: '/images/products/custom-trousers.jpg',
        available: true
      }
    ];

    for (const product of products) {
      await addDoc(productsRef, product);
      console.log('Added product:', product.name);
    }

    // Add sample measurements template
    const measurementsRef = collection(db, 'measurements');
    const measurementTemplate = {
      name: 'Standard Measurements Template',
      measurements: {
        chest: 0,
        waist: 0,
        hip: 0,
        shoulder: 0,
        sleeve: 0,
        neck: 0,
        inseam: 0
      },
      isTemplate: true
    };

    await addDoc(measurementsRef, measurementTemplate);
    console.log('Added measurements template');

    // Add sample order statuses
    const orderStatusesRef = collection(db, 'orderStatuses');
    const statuses = [
      { name: 'Pending', color: '#FFA500' },
      { name: 'In Progress', color: '#4169E1' },
      { name: 'Ready for Fitting', color: '#32CD32' },
      { name: 'Completed', color: '#008000' },
      { name: 'Cancelled', color: '#FF0000' }
    ];

    for (const status of statuses) {
      await addDoc(orderStatusesRef, status);
      console.log('Added order status:', status.name);
    }
    
    // Create subscribers collection
    const subscribersRef = collection(db, 'subscribers');
    const sampleSubscriber = {
      email: 'sample@example.com',
      timestamp: new Date(),
      status: 'active'
    };
    
    await addDoc(subscribersRef, sampleSubscriber);
    console.log('Added subscribers collection with sample subscriber');

    console.log('Database seeding completed successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
  }
};

export default seedDatabase; 
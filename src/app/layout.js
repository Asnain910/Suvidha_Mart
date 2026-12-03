import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';
import { WishlistProvider } from '@/context/WishlistContext';
import { OrderProvider } from '@/context/OrderContext';
import { ProductProvider } from '@/context/ProductContext';

export const metadata = {
  title: 'Suvidha Mart (Suvidha Super Mall) — Fresh Groceries in Pathri, Maharashtra',
  description: 'Order fresh groceries, dairy, snacks, and household essentials online from Suvidha Mart (Suvidha Super Mall), Jawahar Nagar, Pathri, Maharashtra 431506.',
  keywords: 'grocery, online grocery, Suvidha Mart, Suvidha Super Mall, Pathri, Maharashtra 431506, Jawahar Nagar',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <AuthProvider>
          <ProductProvider>
            <CartProvider>
              <WishlistProvider>
                <OrderProvider>
                  {children}
                </OrderProvider>
              </WishlistProvider>
            </CartProvider>
          </ProductProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

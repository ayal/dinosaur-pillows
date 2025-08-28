import { MemberProvider } from '@/integrations';
import { createBrowserRouter, RouterProvider, Navigate, Outlet } from 'react-router-dom';
import { ScrollToTop } from '@/lib/scroll-to-top';

// Import store routes and components
import {
  rootRouteLoader,
  WixServicesProvider,
  MiniCart,
} from '@/wix-verticals/react-pages/react-router/routes/root';
import {
  ProductDetailsRoute,
  productRouteLoader,
} from '@/wix-verticals/react-pages/react-router/routes/product-details';
import {
  StoreCollectionRoute,
  storeCollectionRouteLoader,
} from '@/wix-verticals/react-pages/react-router/routes/store-collection';
import { defaultStoreCollectionRouteRedirectLoader } from '@/wix-verticals/react-pages/react-router/routes/store-redirect';
import { Cart } from '@/wix-verticals/react-pages/react-router/routes/cart';

// Import page components
import Layout from '@/components/Layout';
import HomePage from '@/components/pages/HomePage';
import ContactPage from '@/components/pages/ContactPage';

// Layout component that includes ScrollToTop and WixServicesProvider
function AppLayout() {
  return (
    <WixServicesProvider>
      <ScrollToTop />
      <MiniCart>
        <Layout />
      </MiniCart>
    </WixServicesProvider>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    loader: rootRouteLoader,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "contact",
        element: <ContactPage />,
      },
      {
        path: "store",
        element: (
          <div className="bg-background min-h-screen">
            <div className="max-w-[120rem] mx-auto px-6 py-8">
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-darktext mb-8">
                Dinosaur Collection
              </h1>
              <StoreCollectionRoute productPageRoute="/products" />
            </div>
          </div>
        ),
        loader: defaultStoreCollectionRouteRedirectLoader,
      },
      {
        path: "store/:categorySlug",
        element: (
          <div className="bg-background min-h-screen">
            <div className="max-w-[120rem] mx-auto px-6 py-8">
              <StoreCollectionRoute productPageRoute="/products" />
            </div>
          </div>
        ),
        loader: storeCollectionRouteLoader,
      },
      {
        path: "products/:slug",
        element: (
          <div className="bg-background min-h-screen">
            <div className="max-w-[120rem] mx-auto px-6 py-8">
              <ProductDetailsRoute />
            </div>
          </div>
        ),
        loader: productRouteLoader,
      },
      {
        path: "cart",
        element: (
          <div className="bg-background min-h-screen">
            <div className="max-w-[120rem] mx-auto px-6 py-8">
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-darktext mb-8">
                Shopping Cart
              </h1>
              <Cart />
            </div>
          </div>
        ),
      },
      {
        path: "*",
        element: <Navigate to="/" replace />,
      },
    ],
  },
], {
  basename: import.meta.env.BASE_NAME,
});

export default function AppRouter() {
  return (
    <MemberProvider>
      <RouterProvider router={router} />
    </MemberProvider>
  );
}

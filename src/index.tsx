import { createRoot } from 'react-dom/client';
import { App } from './components/App';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { LazyAbout } from './pages/about/About.lazy';
import { Suspense } from 'react';
import { LazyShop } from './pages/shop/LazyShop';

const root = document.getElementById('root');

if (!root) throw new Error('root is not found');

const router = createBrowserRouter([
   {
      path: '/',
      element: <App />,
      children: [
         {
            path: '/about',
            element: (
               <Suspense fallback="loading">
                  <LazyAbout />
               </Suspense>
            ),
         },
         {
            path: '/shop',
            element: (
               <Suspense fallback="loading">
                  <LazyShop />
               </Suspense>
            ),
         },
      ],
   },
]);

const container = createRoot(root);

container.render(<RouterProvider router={router} />);

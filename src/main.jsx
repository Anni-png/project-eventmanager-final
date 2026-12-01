import React from 'react';
import ReactDOM from 'react-dom/client';
import { EventPage } from './pages/EventPage';
import { EventsPage } from './pages/EventsPage';
import { Provider } from './components/ui/provider';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Root } from './components/Root';
import { EventProvider } from './context/EventContext';
import { AboutPage } from './pages/About';
import { ErrorPage } from './components/ErrorPage';


const router = createBrowserRouter([
    {
        path: '/',
        element: <Root />,
        errorElement: <ErrorPage />,
        children: [

            {
                path: '/',
                element: <EventsPage />,
                // loader: postListLoader,
            },
            {
                path: '/event/:eventId',
                element: <EventPage />,
                // loader: postLoader,
                // action: addComment,
            },
            {
                path: '/about',
                element: <AboutPage />,
                // 
            },
        ],
    },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <Provider>
                <EventProvider>
                    <RouterProvider router={router} />
                </EventProvider>
        </Provider>
    </React.StrictMode>,
);
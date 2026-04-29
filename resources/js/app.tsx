import '../css/app.css';

import { createInertiaApp, router } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import axios from 'axios';
import { route as ziggyRoute } from 'ziggy-js';
import { Ziggy } from './ziggy';

import { initializeTheme } from './hooks/use-appearance';

// Make Ziggy route function available globally
declare global {
    interface Window {
        route: any;
    }
}

window.route = (name: string, params?: any, absolute?: boolean) => {
    try {
        return ziggyRoute(name, params, absolute, Ziggy as any);
    } catch (error) {
        console.error('Route error:', error, 'Route name:', name, 'Params:', params);
        throw error;
    }
};

console.log('✓ Ziggy route function configured globally');

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

// Configure Axios BEFORE Inertia loads
// Inertia uses Axios internally, so this configuration will be inherited
axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';
axios.defaults.withCredentials = true;

// Make axios globally available
(window as any).axios = axios;

import { ConfirmationProvider } from './context/confirmation-context';

createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    resolve: (name) =>
        resolvePageComponent(
            `./pages/${name}.tsx`,
            import.meta.glob('./pages/**/*.tsx'),
        ),
    setup({ el, App, props }) {
        const root = createRoot(el);

        /* ... imports ... */

        root.render(
            <StrictMode>
                <ConfirmationProvider>
                    <App {...props} />
                </ConfirmationProvider>
            </StrictMode>,
        );
    },
    progress: {
        color: 'blue',
    },
});



// Initialize theme
initializeTheme();


import '../css/app.css';

import { createInertiaApp, router } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import axios from 'axios';

import { initializeTheme } from './hooks/use-appearance';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

// Configure Axios BEFORE Inertia loads
// Inertia uses Axios internally, so this configuration will be inherited
axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';
axios.defaults.withCredentials = true;

// Get CSRF token from meta tag and set globally
const csrfTokenMeta = document.head.querySelector<HTMLMetaElement>('meta[name="csrf-token"]');
if (csrfTokenMeta) {
    const token = csrfTokenMeta.content;
    // Set CSRF token in default headers for all requests
    axios.defaults.headers.common['X-CSRF-TOKEN'] = token;

    // Make axios globally available
    (window as any).axios = axios;

    console.log('✓ CSRF Token configured:', token.substring(0, 10) + '...');
} else {
    console.error('✗ CSRF token not found in meta tags!');
}

createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    resolve: (name) =>
        resolvePageComponent(
            `./pages/${name}.tsx`,
            import.meta.glob('./pages/**/*.tsx'),
        ),
    setup({ el, App, props }) {
        const root = createRoot(el);

        root.render(
            <StrictMode>
                <App {...props} />
            </StrictMode>,
        );
    },
    progress: {
        color: 'blue',
    },
});

// CRITICAL: Add CSRF token to every Inertia request
router.on('before', (event) => {
    const token = document.head.querySelector<HTMLMetaElement>('meta[name="csrf-token"]')?.content;
    if (token) {
        // Ensure CSRF token is in headers for this request
        event.detail.visit.headers = {
            ...event.detail.visit.headers,
            'X-CSRF-TOKEN': token,
        };
        console.log('🔒 Adding CSRF token to request:', event.detail.visit.method, event.detail.visit.url);
    } else {
        console.error('❌ No CSRF token found for request!');
    }
});

// Initialize theme
initializeTheme();


import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    server: {
        host: '127.0.0.1',
        port: 5173,
        hmr: {
            host: '127.0.0.1',
        },
    },
    plugins: [
        laravel({
            input: [
                'resources/css/app.css',
                'resources/css/spa.css',
                'resources/js/app.js',
                'resources/js/react-app.jsx',
                'resources/js/spa-app.jsx',
            ],
            refresh: true,
        }),
        tailwindcss(),
        react(),
    ],
});

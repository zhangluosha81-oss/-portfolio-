import {defineConfig} from 'vite';

export default defineConfig({
  base: './',
  server: {host: '127.0.0.1', port: 5173, strictPort: true, proxy: {'/api': {target:'http://127.0.0.1:3001',changeOrigin:false}}},
  preview: {host: '127.0.0.1', port: 4174, strictPort: true},
  build: {outDir: 'dist', emptyOutDir: true, rolldownOptions: {input: {main: 'index.html', about: 'about.html',visual:'visual.html',film:'film.html',social:'social.html'}}},
});

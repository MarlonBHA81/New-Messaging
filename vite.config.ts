import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';

export default defineConfig({
  build: {
    lib: {
      entry: 'src/index.ts',
      name: 'AddToCalendar',
      fileName: (format) =>
        format === 'es' ? 'add-to-calendar.es.js' : 'add-to-calendar.js',
    },
    rollupOptions: {
      output: {
        exports: 'named',
      },
    },
  },
  plugins: [dts({ rollupTypes: true })],
});

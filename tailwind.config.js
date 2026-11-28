import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
      fontFamily: {
        codystar: ['"Codystar"', "cursive"],
      },
    },
  },
  plugins: [],

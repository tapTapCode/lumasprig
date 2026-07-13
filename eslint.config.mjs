import { FlatCompat } from '@eslint/eslintrc';

const compat = new FlatCompat({ baseDirectory: import.meta.dirname });

const config = [
  {
    ignores: [
      '.next/**',
      'node_modules/**',
      'playwright-report/**',
      'test-results/**',
      'outputs/**',
      'next-env.d.ts',
    ],
  },
  ...compat.extends('next/core-web-vitals', 'next/typescript'),
  {
    rules: {
      // Locale links intentionally perform a full navigation so the query-selected
      // language is reflected consistently by every client page.
      '@next/next/no-html-link-for-pages': 'off',
    },
  },
];

export default config;

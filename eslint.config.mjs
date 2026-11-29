import { dirname } from 'path';
import { fileURLToPath } from 'url';
import nextCoreWebVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';

const __dirname = dirname(fileURLToPath(import.meta.url));

export default [
  {
    ignores: [
      '.next/**',
      'node_modules/**',
      'coverage/**',
      'next-env.d.ts',
      'eslint.config.mjs',
    ],
  },
  ...nextCoreWebVitals,
  ...nextTypescript,
  {
    rules: {
      // Allow unused variables prefixed with underscore (common pattern)
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      // React rules - only warn for minor issues
      'react/no-unescaped-entities': 'warn',
      // Allow console in development
      'no-console': 'warn',
      // setMounted pattern is necessary for SSR hydration - warn only
      'react-hooks/set-state-in-effect': 'warn',
      // Allow explicit any in test files
      '@typescript-eslint/no-explicit-any': 'warn',
    },
  },
];
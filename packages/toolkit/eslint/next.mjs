import { FlatCompat } from '@eslint/eslintrc';
import { globalIgnores } from 'eslint/config';
import base from './base.mjs';

const compat = new FlatCompat();

const config = [
  ...base,
  ...compat.extends('next/core-web-vitals', 'next/typescript'),
  globalIgnores(['.next', 'next-env.d.ts', 'global.d.ts']),
];

export default config;

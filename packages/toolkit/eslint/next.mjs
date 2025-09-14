import base from './base.mjs';
import { FlatCompat } from '@eslint/eslintrc';
import { globalIgnores } from 'eslint/config';

const compat = new FlatCompat();

export default [
  ...base,
  ...compat.extends('next/core-web-vitals', 'next/typescript'),
  globalIgnores(['.next', 'next-env.d.ts', 'global.d.ts']),
];

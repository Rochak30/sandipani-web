import next from 'eslint-config-next/core-web-vitals';

const config = [
  {
    ignores: ['.next/**', 'out/**', 'node_modules/**', 'scripts/**', '.impeccable/**', 'next-env.d.ts'],
  },
  ...next,
];

export default config;

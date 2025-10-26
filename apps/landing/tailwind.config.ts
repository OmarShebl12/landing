import type { Config } from 'tailwindcss';
import sharedConfig from '@kingtut/config/tailwind/tailwind.config';

const config: Config = {
  ...sharedConfig,
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    '../../packages/ui/src/**/*.{js,ts,jsx,tsx}',
  ],
};

export default config;

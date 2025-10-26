module.exports = {
  extends: [
    './base.js',
    'next/core-web-vitals',
  ],
  rules: {
    // Next.js specific rules
    '@next/next/no-html-link-for-pages': 'error',
    '@next/next/no-img-element': 'error',
    'react/jsx-key': 'error',
    
    // Allow default exports for Next.js pages and API routes
    'import/no-default-export': 'off',
    
    // Next.js Image component
    'jsx-a11y/alt-text': [
      'warn',
      {
        elements: ['img'],
        img: ['Image'],
      },
    ],
  },
  overrides: [
    {
      files: ['**/app/**/*.tsx', '**/pages/**/*.tsx'],
      rules: {
        'import/no-default-export': 'off',
      },
    },
  ],
};

module.exports = {
  extends: [
    './base.js',
  ],
  rules: {
    // Libraries should use named exports
    'import/no-default-export': 'error',
    'import/prefer-default-export': 'off',
    
    // Stricter for libraries
    '@typescript-eslint/explicit-function-return-type': [
      'warn',
      {
        allowExpressions: true,
        allowTypedFunctionExpressions: true,
        allowHigherOrderFunctions: true,
        allowDirectConstAssertionInArrowFunctions: true,
      },
    ],
    
    // Ensure proper exports
    '@typescript-eslint/explicit-module-boundary-types': [
      'warn',
      {
        allowArgumentsExplicitlyTypedAsAny: false,
        allowDirectConstAssertionInArrowFunctions: true,
        allowHigherOrderFunctions: true,
        allowTypedFunctionExpressions: true,
      },
    ],
    
    // Documentation
    'jsdoc/require-description': 'off',
    'jsdoc/require-param-description': 'off',
    'jsdoc/require-returns-description': 'off',
  },
  overrides: [
    {
      // Allow default exports for index files if needed
      files: ['**/index.ts', '**/index.tsx'],
      rules: {
        'import/no-default-export': 'off',
      },
    },
  ],
};

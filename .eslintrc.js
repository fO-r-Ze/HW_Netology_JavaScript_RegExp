module.exports = {
  env: {
    browser: true,
    es2021: true,
    node: true,
    jest: true, // чтобы ESLint понимал глобальные переменные Jest (describe, test, expect и т.д.)
  },
  extends: 'airbnb-base',
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
  },
  rules: {
    'linebreak-style': 'off',
  },
};

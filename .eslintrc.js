module.exports = {
  env: {
    browser: true,
    es2021: true,
  },
  extends: 'airbnb-base',
  parserOptions: {
    ecmaVersion: 12,
    sourceType: 'module',
  },
  rules: {
    // Здесь можно добавить свои правила или отключить ненужные
    // Например, разрешить использовать console.log
    'no-console': 'off',
  },
};
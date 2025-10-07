import eslintPluginVue from 'eslint-plugin-vue';

export default [
  // 忽略某些文件或目录
  { ignores: ['node_modules/**', 'dist/**', 'build/**', '*.min.js', '*.bundle.js', '.gitignore'] },
  
  // 基础配置
  { languageOptions: { ecmaVersion: 'latest', sourceType: 'module' } },
  
  // Vue插件配置
  ...eslintPluginVue.configs['flat/essential'],
  
  // 自定义规则
  {
    rules: {
      'vue/no-unused-vars': 'error',
      'vue/no-mutating-props': 'error',
      'vue/require-default-prop': 'warn',
      'vue/require-prop-types': 'warn',
      'no-console': 'off',
      'no-debugger': 'off',
      'semi': ['error', 'always'],
      'quotes': ['error', 'single']
    }
  }
];
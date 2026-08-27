module.exports = {
  default: {
    requireModule: ['ts-node/register'],
    require: ['src/support/**/*.ts', 'src/stepDefinitions/**/*.ts'],
    paths: ['features/**/*.feature'],
    format: [
      'summary',
      'progress-bar',
      "allure-cucumberjs/reporter"
    ],
    formatOptions: { snippetInterface: 'async-await' },
  },
};

export default {
  multipass: true,
  plugins: [
    {
      name: 'preset-default',
      params: {
        overrides: {
          // Keep viewBox: components are sized and scaled via CSS.
          removeViewBox: false,
        },
      },
    },
  ],
};

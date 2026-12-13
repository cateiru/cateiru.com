module.exports = {
  plugins: {
    "postcss-preset-env": {
      stage: 2,
    },
    ...(process.env.NODE_ENV === "production"
      ? { cssnano: { browserslist: { query: "defaults" } } }
      : {}),
  },
};

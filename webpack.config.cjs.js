const path = require('path');

module.exports = {
  entry: './src/markdown-it.ts',
  output: {
    path: path.resolve(__dirname, 'babel'),
    filename: 'markdown-it.cjs',
    libraryTarget: 'commonjs2',
  },
  resolve: {
    extensions: [".ts", ".js"],
  },
  module: {
    rules: [
      {
        test: /\.ts$/,
        use: [
          { loader: 'babel-loader' },
          { loader: 'ts-loader', options: { transpileOnly: true } }
        ],
        exclude: /node_modules/,
      },
    ],
  },
  mode: 'production',
  optimization: {
    usedExports: true,
  },
};

import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default {
  entry: './src/markdown-it.ts',
  output: {
    path: path.resolve(__dirname, 'babel'),
    filename: 'markdown-it.mjs',
    library: {
      type: 'module',
    },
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
  experiments: {
    outputModule: true,
  },
};

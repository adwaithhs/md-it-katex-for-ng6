import path from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default {
  entry: './src/markdown-it.ts',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'markdown-it.js',
    library: {
      type: "umd",
    },
    globalObject: "this",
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

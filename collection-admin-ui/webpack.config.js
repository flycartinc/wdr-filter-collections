// Same build as Discount Rules' admin-ui/webpack.config.js, pointed at the add-on's assets/admin/{js,css}/dist.
const webpack = require("webpack");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const CssMinimizerPlugin = require("css-minimizer-webpack-plugin");
const TerserPlugin = require("terser-webpack-plugin");
const path = require("path");
const distJs = path.resolve(__dirname, "../assets/admin/js/dist");
const distCssFile = path.resolve(__dirname, "../assets/admin/css/dist/style.css");
const cssRelativeFromDistJs = path.relative(distJs, distCssFile);

module.exports = {
    entry: "./src/index.tsx",
    output: {
        path: distJs,
        clean: true,
        filename: "[name].bundle.js",
        chunkFilename: "[name].bundle.js",
        publicPath: "",
    },
    optimization: {
        chunkIds: "named",
        minimizer: [
            new TerserPlugin({extractComments: false, terserOptions: {format: {comments: false}}}),
            new CssMinimizerPlugin({minify: CssMinimizerPlugin.lightningCssMinify}),
        ],
        splitChunks: {
            cacheGroups: {
                default: false,
                vendors: false,
                shared: {test: /[\\/]src[\\/]/, name: "shared", minChunks: 2, chunks: "async", minSize: 10000},
                lazy: {
                    test: /[\\/]node_modules[\\/]/,
                    // no "@" in file names (wp.org badly_named_files)
                    name(module) {
                        const packageName = module.context.match(/[\\/]node_modules[\\/](.*?)([\\/]|$)/);
                        return `${packageName ? "wfc-" + packageName[1].replace(/[@\/]/g, '') : 'main'}`;
                    },
                    chunks: 'async',
                },
            },
        },
    },
    module: {
        rules: [
            {test: /\.tsx?$/, exclude: /node_modules/, use: 'ts-loader'},
            {test: /\.css$/, use: [MiniCssExtractPlugin.loader, "css-loader", "postcss-loader"]},
        ],
    },
    resolve: {
        extensions: ['.tsx', '.ts', '.js', '.jsx'],
        alias: {'@': path.resolve(__dirname, '')},
    },
    plugins: [
        new webpack.ProvidePlugin({React: "react"}),
        new MiniCssExtractPlugin({filename: cssRelativeFromDistJs, chunkFilename: cssRelativeFromDistJs}),
    ],
};

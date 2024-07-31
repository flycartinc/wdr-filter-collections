const webpack = require("webpack");
const react = new webpack.ProvidePlugin({
    React: "react",
});

// const BundleAnalyzerPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin;
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const path = require("path");
module.exports = {
    entry: "./src/index.tsx",
    output: {
        path: __dirname,
        filename: "../assets/admin/js/dist/[name].bundle.js",
    },
    module: {
        rules: [
            {
                test: /\.tsx?$/,
                exclude: /node_modules/,
                use: 'ts-loader',
            },
            {
                test: /\.css$/,
                // use: ["style-loader", "css-loader","postcss-loader"],
                use: [MiniCssExtractPlugin.loader, "css-loader", "postcss-loader"],
            },
        ],
    },
    resolve: {
        extensions: ['.tsx', '.ts', '.js', '.jsx'],
        alias: {
            '@': path.resolve(__dirname, ''),
        }
    },
    plugins: [react, new MiniCssExtractPlugin({
        filename: "../assets/admin/css/dist/style.css",
    })],

};
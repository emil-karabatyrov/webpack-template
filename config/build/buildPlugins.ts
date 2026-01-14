import { Configuration } from 'webpack';
import path from 'path';
import { BuildOptions } from './types/types';
import HTMLWebpackPlugin from 'html-webpack-plugin';
import MiniCssExtractPlugin from 'mini-css-extract-plugin';
import { BundleAnalyzerPlugin } from 'webpack-bundle-analyzer';
import webpack from 'webpack';
import ForkTsCheckerWebpackPlugin from 'fork-ts-checker-webpack-plugin';
import ReactRefreshWebpackPlugin from '@pmmmwh/react-refresh-webpack-plugin';
import CopyPlugin from 'copy-webpack-plugin';
export function buildPlugins({
   mode,
   paths,
   analyzer,
   platform,
}: BuildOptions): Configuration['plugins'] {
   const isProd = mode === 'production';
   const isDev = mode === 'development';

   const plugins: Configuration['plugins'] = [
      new HTMLWebpackPlugin({
         template: paths.html,
         favicon: path.resolve(paths.public, 'icons8-favicon-16.ico'),
      }),
      new webpack.DefinePlugin({
         _PLATFORM_: JSON.stringify(platform),
      }),
   ];

   if (isDev) {
      plugins.push(new ForkTsCheckerWebpackPlugin());
      plugins.push(new ReactRefreshWebpackPlugin());
   }

   if (isProd) {
      plugins.push(
         new MiniCssExtractPlugin({
            filename: 'css/[name].[contenthash:8].css',
            chunkFilename: 'css/[name].[contenthash:8].css',
         })
      );
      plugins.push(
         new CopyPlugin({
            patterns: [
               {
                  from: path.resolve(paths.public, 'locales'),
                  to: path.resolve(paths.output, 'locales'),
               },
            ],
         })
      );
   }

   if (analyzer) {
      plugins.push(new BundleAnalyzerPlugin());
   }

   return plugins;
}

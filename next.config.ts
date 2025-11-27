// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  // 外部ドメインの画像を許可するための設定を追加
  images: {
    // 許可するホスト名（PokeAPIの画像が置かれている場所）
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'raw.githubusercontent.com', // このホスト名を許可
      },
      // 仮の画像URL (https://via.placeholder.com) が必要であれば、以下も追加
      // {
      //   protocol: 'https',
      //   hostname: 'via.placeholder.com',
      // },
    ],
  },
};

module.exports = nextConfig;
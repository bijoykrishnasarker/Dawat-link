const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Prevent Metro from crashing when Next.js writes into apps/guest-web/.next during dev
config.resolver.blockList = [
  /.*[/\\]\.next[/\\].*/,
  /.*[/\\]\.turbo[/\\].*/,
  /.*[/\\]apps[/\\]guest-web[/\\]public[/\\](_expo|assets)[/\\].*/,
];

module.exports = config;

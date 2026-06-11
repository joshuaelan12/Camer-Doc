import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.camerdoc.app',
  appName: 'CamerDoc',
  webDir: 'out',
  server: {
    url: 'https://camerdoc.netlify.app',
    cleartext: false,
  },
  android: {
    allowMixedContent: false,
    backgroundColor: '#ffffff',
  },
  ios: {
    contentInset: 'automatic',
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: '#1a73e8',
      androidSplashResourceName: 'splash',
      showSpinner: false,
    },
  },
};

export default config;

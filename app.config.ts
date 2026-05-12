import { ConfigContext, ExpoConfig } from "expo/config";

type EnvVariables = {
  toneClientId: string;
  toneApiKey: string;
};

function getEnvVariables(): EnvVariables {
  const isProd = process.env.NODE_ENV === "production";

  if (isProd) {
    return {
      toneClientId: process.env.EXPO_PUBLIC_PROD_TONE_CLIENT_ID || "",
      toneApiKey: process.env.EXPO_PUBLIC_PROD_TONE_API_KEY || "",
    };
  }

  return {
    toneClientId: process.env.EXPO_PUBLIC_DEV_TONE_CLIENT_ID || "",
    toneApiKey: process.env.EXPO_PUBLIC_DEV_TONE_API_KEY || "",
  };
}

const envVariables = getEnvVariables();

// config comes from app.json
export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: config.name || "Talee",
  slug: config.slug || "talee",
  version: config.version || "1.0.0",

  // 1. Add Native OS Configurations
  ios: {
    ...config.ios,
    bundleIdentifier: "com.talee.app",
    infoPlist: {
      ...config.ios?.infoPlist,
      NSMicrophoneUsageDescription:
        "This app uses the microphone to detect acoustic tones.",
      UIBackgroundModes: ["audio"], // Required for background listening
    },
  },
  android: {
    ...config.android,
    package: "com.talee.app",
    permissions: [
      ...(config.android?.permissions || []),
      "RECORD_AUDIO",
      "FOREGROUND_SERVICE",
      "FOREGROUND_SERVICE_MICROPHONE",
    ],
  },

  extra: {
    ...config.extra,
    toneClientId: envVariables.toneClientId,
    toneApiKey: envVariables.toneApiKey,
  },

  plugins: [
    ...(config.plugins || []),
    "expo-dev-client",
    "expo-router",
    "expo-secure-store",
    "expo-web-browser",
    [
      "expo-build-properties", // Add this to ensure Android SDK versions match
      {
        android: {
          minSdkVersion: 24,
          compileSdkVersion: 36,
          targetSdkVersion: 35,
        },
      },
    ],
    [
      "react-native-permissions",
      {
        iosPermissions: ["Microphone"],
      },
    ],
  ],
});

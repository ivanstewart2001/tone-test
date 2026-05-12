import { useToneDetection } from "@toneknows/tone-framework-cpp";
import Constants from "expo-constants";
import React from "react";
import { Button, Text, View } from "react-native";

export default function ToneDetectionScreen() {
  const {
    isListening,
    lastSequence,
    amplitude,
    startListening,
    stopListening,
  } = useToneDetection({
    clientId: Constants.toneClientId,
    apiKey: Constants.toneApiKey,
    baseURL: "https://api.toneadmin.com",
    enableInAppContent: false,
    enableAudioAnalytics: true,
    audioAnalyticsConfig: {
      clientId: Constants.toneClientId,
      sequenceWindowMs: 700,
    },
    onSequence: (event) => {
      console.log("Sequence detected:", event.sequence);
      console.log("Device code:", event.deviceCode); // Unique device identifier
    },
  });

  return (
    <View style={{ padding: 20 }}>
      {lastSequence && <Text>Last Sequence: {lastSequence}</Text>}
      <Text>Amplitude: {amplitude.toFixed(4)}</Text>
      <Button
        title={isListening ? "Stop" : "Start"}
        onPress={isListening ? stopListening : startListening}
      />
    </View>
  );
}

import { useAuth } from "@clerk/clerk-expo";
import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";
import { LayoutChangeEvent, View } from "react-native";
import {StatusBar} from "expo-status-bar"


const InitialLayout = ({ onLayoutRootView }:{ onLayoutRootView: (event: LayoutChangeEvent) => void }) => {
  const { isLoaded, isSignedIn } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (!isLoaded) return;

    const inAuthPage = segments[0] === "(auth)";

    if (!isSignedIn && !inAuthPage) router.replace("/(auth)/login");
    else if (isSignedIn && inAuthPage) router.replace("/(tabs)");
  }, [isLoaded, isSignedIn, segments]);

  if (!isLoaded) return null;

  return (
    <View onLayout={onLayoutRootView} style={{flex:1}}>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      />
    </View>
  );
};

export default InitialLayout;

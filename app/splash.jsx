import React from "react";
import { Text, View, Image , StatusBar} from "react-native";
import { Link } from "expo-router";
import logo from "../assets/splash.png";

export default function Splash() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Image
        className="w-24 h-24 m-2"
        source={logo}
      />
      <Text className="text-2xl font-bold">
        VET<Text className="color-[#FFD700]">NOW</Text>
      </Text>
      <StatusBar style="auto" />

      <Link href="/home">Home</Link>
        <Link href="/splash">Splash</Link>
        <Link href="/">Index</Link>
    </View>
  );
}

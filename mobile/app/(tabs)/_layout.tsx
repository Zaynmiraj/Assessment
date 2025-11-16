import { HapticTab } from "@/components/haptic-tab";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import i18n from "@/i18n";
import { Tabs } from "expo-router";
import React from "react";
import { useTranslation } from "react-i18next"; // Import the i18n hook
import { Text, TouchableOpacity, View } from "react-native";

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const { t } = useTranslation(); // Initialize useTranslation hook for language

  // Toggle language function
  const toggleLanguage = () => {
    const newLanguage = i18n.language === "en" ? "fr" : "en";
    i18n.changeLanguage(newLanguage); // Change language dynamically
  };

  return (
    <View style={{ flex: 1 }}>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
          headerShown: false,
          tabBarButton: HapticTab,
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: t("projects"), // Use the translation for "Project"
            tabBarIcon: ({ color }) => (
              <IconSymbol size={28} name="message.fill" color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="ChatScreen"
          options={{
            title: t("messages"), // Use the translation for "Chat"
            tabBarIcon: ({ color }) => (
              <IconSymbol size={28} name="message.fill" color={color} />
            ),
          }}
        />
      </Tabs>

      {/* Language Toggle Button */}
      <TouchableOpacity
        style={{
          position: "absolute",
          bottom: 290,
          right: 15,
          backgroundColor: "#007bff",
          paddingVertical: 10,
          paddingHorizontal: 15,
          borderRadius: 25,
        }}
        onPress={toggleLanguage}
      >
        <Text style={{ color: "#fff", fontWeight: "300", fontSize: 13 }}>
          {i18n.language === "en" ? "Switch to French" : "Switch to English"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

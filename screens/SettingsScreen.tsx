// app/screens/SettingsScreen.tsx

import React, { useLayoutEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Switch,
} from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { NavStackParams } from "../navigation/NavStackParams";
import { FIREBASE_AUTH } from "../../FirebaseConfig";
import { useThemeMode } from "../context/ThemeContext";
import { themes } from "../theme/colors";
import Ionicons from "react-native-vector-icons/Ionicons";

type SettingsNavigationProp = StackNavigationProp<NavStackParams, "Settings">;

type Props = {
  navigation: SettingsNavigationProp;
};

export default function SettingsScreen({ navigation }: Props) {
  const { theme, toggleTheme } = useThemeMode();
  const currentTheme = themes[theme ?? "dark"];

  const handleLogout = async () => {
    try {
      await FIREBASE_AUTH.signOut();
    } catch (error) {
      Alert.alert("Error", "Could not log out.");
    }
  };

  // ✅ Consistent white nav bar with black icons/text
  useLayoutEffect(() => {
    navigation.setOptions({
      headerStyle: {
        backgroundColor: "#fff",
      },
      headerTintColor: "black",
      headerTitleStyle: {
        color: "black",
      },
      headerRight: () => (
        <View style={{ flexDirection: "row", gap: 16, marginRight: 8 }}>
          <TouchableOpacity onPress={() => navigation.navigate("Home")}>
            <Ionicons name="home-outline" size={22} color="black" />
          </TouchableOpacity>
        </View>
      ),
    });
  }, [navigation]);

  return (
    <View
      style={[styles.container, { backgroundColor: currentTheme.background }]}
    >
      <Text style={[styles.title, { color: currentTheme.primary }]}>
        ⚙️ Settings
      </Text>

      <View style={styles.row}>
        <Text style={[styles.label, { color: currentTheme.text }]}>
          Dark Mode
        </Text>
        <Switch
          value={theme === "dark"}
          onValueChange={toggleTheme}
          trackColor={{ false: "#767577", true: currentTheme.primary }}
          thumbColor={theme === "dark" ? "#fff" : "#ccc"}
        />
      </View>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: currentTheme.card }]}
        onPress={() => navigation.navigate("Account")}
      >
        <Text style={[styles.buttonText, { color: currentTheme.text }]}>
          My Account
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: currentTheme.card }]}
        onPress={handleLogout}
      >
        <Text style={[styles.buttonText, { color: currentTheme.text }]}>
          Log Out
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "flex-start",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 30,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
  },
  label: {
    fontSize: 18,
  },
  button: {
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  buttonText: {
    fontWeight: "600",
    textAlign: "center",
  },
});

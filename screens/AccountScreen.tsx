// app/screens/AccountScreen.tsx

import React, { useLayoutEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { FIREBASE_AUTH } from "../../FirebaseConfig";
import { useThemeMode } from "../context/ThemeContext";
import { themes } from "../theme/colors";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { NavStackParams } from "../navigation/NavStackParams";

type AccountNavigationProp = StackNavigationProp<NavStackParams, "Account">;

export default function AccountScreen() {
  const user = FIREBASE_AUTH.currentUser;
  const { theme } = useThemeMode();
  const currentTheme = themes[theme ?? "dark"];
  const navigation = useNavigation<AccountNavigationProp>();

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
        👤 My Account
      </Text>

      {user ? (
        <>
          <Text style={[styles.label, { color: currentTheme.subtext }]}>
            Email:
          </Text>
          <Text style={[styles.value, { color: currentTheme.text }]}>
            {user.email}
          </Text>

          <Text style={[styles.label, { color: currentTheme.subtext }]}>
            UID:
          </Text>
          <Text style={[styles.value, { color: currentTheme.text }]}>
            {user.uid}
          </Text>
        </>
      ) : (
        <Text style={[styles.error, { color: "red" }]}>
          No user is currently logged in.
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },
  label: {
    fontWeight: "600",
    marginTop: 10,
  },
  value: {
    fontSize: 16,
  },
  error: {
    fontSize: 16,
  },
});

// app/screens/FavoritesScreen.tsx

import React, { useLayoutEffect } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image,
  TouchableOpacity,
} from "react-native";
import { useFavorites } from "../context/FavoritesContext";
import { StackNavigationProp } from "@react-navigation/stack";
import { NavStackParams } from "../navigation/NavStackParams";
import { useNavigation } from "@react-navigation/native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useThemeMode } from "../context/ThemeContext";
import { themes } from "../theme/colors";

type NavigationProp = StackNavigationProp<NavStackParams, "Details">;

export default function FavoritesScreen() {
  const { favorites } = useFavorites();
  const navigation = useNavigation<NavigationProp>();
  const { theme } = useThemeMode();
  const currentTheme = themes[theme ?? "dark"];

  // ✅ Consistent light-style header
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
          <TouchableOpacity onPress={() => navigation.navigate("Settings")}>
            <Ionicons name="settings-outline" size={22} color="black" />
          </TouchableOpacity>
        </View>
      ),
    });
  }, [navigation]);

  const renderHotel = ({ item }: any) => {
    const image =
      item.hotel.media?.[0]?.uri ||
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80";

    return (
      <View style={[styles.card, { backgroundColor: currentTheme.card }]}>
        <Image source={{ uri: image }} style={styles.image} />
        <Text style={[styles.name, { color: currentTheme.text }]}>
          {item.hotel.name}
        </Text>
        <TouchableOpacity
          onPress={() => navigation.navigate("Details", { hotel: item })}
        >
          <Text style={[styles.link, { color: currentTheme.primary }]}>
            View Details →
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View
      style={[styles.container, { backgroundColor: currentTheme.background }]}
    >
      <Text style={[styles.title, { color: currentTheme.primary }]}>
        Your Favorite Hotels ❤️
      </Text>
      <FlatList
        data={favorites}
        renderItem={renderHotel}
        keyExtractor={(item, index) => index.toString()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    textAlign: "center",
  },
  card: {
    padding: 10,
    borderRadius: 10,
    marginBottom: 15,
  },
  image: {
    width: "100%",
    height: 150,
    borderRadius: 8,
    marginBottom: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
  },
  link: {
    marginTop: 5,
  },
});

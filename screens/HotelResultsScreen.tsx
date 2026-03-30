// app/screens/HotelResultsScreen.tsx

import React, { useLayoutEffect } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { RouteProp, useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { NavStackParams, Hotel } from "../navigation/NavStackParams";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useThemeMode } from "../context/ThemeContext";
import { themes } from "../theme/colors";

type HotelResultsRouteProp = RouteProp<NavStackParams, "HotelResults">;
type HotelResultsNavigationProp = StackNavigationProp<
  NavStackParams,
  "HotelResults"
>;

type Props = {
  route: HotelResultsRouteProp;
  navigation: HotelResultsNavigationProp;
};

export default function HotelResultsScreen({ route }: Props) {
  const { results = [] } = route.params;
  const navigation = useNavigation<HotelResultsNavigationProp>();

  const { theme } = useThemeMode();
  const currentTheme = themes[theme ?? "dark"];

  // ✅ Light-mode-style navbar (white background, black icons/text)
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
          <TouchableOpacity onPress={() => navigation.navigate("Favorites")}>
            <Ionicons name="heart-outline" size={22} color="black" />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate("Settings")}>
            <Ionicons name="settings-outline" size={22} color="black" />
          </TouchableOpacity>
        </View>
      ),
    });
  }, [navigation]);

  const renderHotel = ({ item }: { item: Hotel }) => {
    const image =
      item.hotel.media?.[0]?.uri ||
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80";

    const name = item.hotel?.name || "Hotel Name";
    const price = item.offers?.[0]?.price?.total || "N/A";
    const currency = item.offers?.[0]?.price?.currency || "";
    const rating = item.hotel?.rating || null;

    return (
      <View
        style={[
          styles.card,
          {
            backgroundColor: currentTheme.card,
            borderColor: currentTheme.border,
          },
        ]}
      >
        <Image source={{ uri: image }} style={styles.image} />
        <Text style={[styles.name, { color: currentTheme.text }]}>{name}</Text>
        <Text style={[styles.price, { color: currentTheme.subtext }]}>
          {price} {currency}
        </Text>
        <Text style={[styles.rating, { color: currentTheme.text }]}>
          {rating ? `Rating: ${rating}/5` : "Rating: Not available"}
        </Text>
        <TouchableOpacity
          onPress={() => navigation.navigate("Details", { hotel: item })}
        >
          <Text style={[styles.link, { color: currentTheme.text }]}>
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
        Hotels Found 🏨
      </Text>
      <FlatList
        data={results}
        renderItem={renderHotel}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  list: {
    paddingBottom: 40,
  },
  card: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 10,
    marginBottom: 20,
  },
  image: {
    height: 180,
    borderRadius: 12,
    marginBottom: 10,
    width: "100%",
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
  },
  price: {
    marginBottom: 4,
  },
  rating: {
    fontSize: 16,
    marginBottom: 8,
  },
  link: {
    textAlign: "right",
    fontWeight: "600",
  },
});

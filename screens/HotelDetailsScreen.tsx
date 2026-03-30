// app/screens/HotelDetailsScreen.tsx
import React, { useLayoutEffect } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { RouteProp } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { NavStackParams, Hotel } from "../navigation/NavStackParams";
import Ionicons from "react-native-vector-icons/Ionicons";
import Carousel from "react-native-reanimated-carousel";
import { useFavorites } from "../context/FavoritesContext";
import { useThemeMode } from "../context/ThemeContext";
import { themes } from "../theme/colors";

const { width } = Dimensions.get("window");

type HotelDetailsRouteProp = RouteProp<NavStackParams, "Details">;
type NavigationProp = StackNavigationProp<NavStackParams, "Details">;

type Props = {
  route: HotelDetailsRouteProp;
  navigation: NavigationProp;
};

export default function HotelDetailsScreen({ route, navigation }: Props) {
  const { hotel } = route.params;
  const { theme } = useThemeMode();
  const currentTheme = themes[theme ?? "dark"];

  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  const favorite = isFavorite(hotel);

  const toggleFavorite = () => {
    favorite ? removeFavorite(hotel) : addFavorite(hotel);
  };

  // ✅ Force navbar to always look light-style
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

  const fallbackImages = [
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&q=80",
  ];

  const images = hotel.hotel.media?.map((m) => m.uri) ?? fallbackImages;

  const name = hotel.hotel?.name || "Hotel Name";
  const price = hotel.offers?.[0]?.price?.total || "N/A";
  const currency = hotel.offers?.[0]?.price?.currency || "EUR";
  const description =
    hotel.offers?.[0]?.room?.description?.text || "No description available.";
  const address = hotel.hotel?.address?.lines?.join(", ") || "Unknown address";
  const roomType =
    hotel.offers?.[0]?.room?.typeEstimated?.category || "Standard";
  const rating = hotel.hotel?.rating || "N/A";

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: currentTheme.background }]}
    >
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={[styles.back, { color: currentTheme.text }]}>
          ← Back to Results
        </Text>
      </TouchableOpacity>

      <View style={styles.header}>
        <Text style={[styles.name, { color: currentTheme.text }]}>{name}</Text>
        <TouchableOpacity onPress={toggleFavorite}>
          <Ionicons
            name="heart"
            size={24}
            color={favorite ? "darkred" : currentTheme.text}
          />
        </TouchableOpacity>
      </View>

      <Carousel
        loop
        width={width - 40}
        height={200}
        autoPlay
        data={images}
        scrollAnimationDuration={1000}
        renderItem={({ item }) => (
          <Image source={{ uri: item }} style={styles.carouselImage} />
        )}
        style={{ marginBottom: 16 }}
      />

      <Text style={[styles.rating, { color: currentTheme.text }]}>
        ★★★★★ {rating !== "N/A" ? `${rating}/5` : ""}
      </Text>

      <Text style={[styles.section, { color: currentTheme.text }]}>
        <Text style={styles.label}>Room Type:</Text> {roomType}
      </Text>
      <Text style={[styles.section, { color: currentTheme.text }]}>
        <Text style={styles.label}>Price:</Text> {price} {currency}
      </Text>
      <Text style={[styles.section, { color: currentTheme.text }]}>
        <Text style={styles.label}>Hotel Address:</Text> {address}
      </Text>

      <Text style={[styles.label, { color: currentTheme.text }]}>
        Amenities:
      </Text>
      <View style={{ marginBottom: 10 }}>
        <Text style={[styles.amenity, { color: currentTheme.text }]}>
          • WiFi
        </Text>
        <Text style={[styles.amenity, { color: currentTheme.text }]}>
          • Parking etc
        </Text>
      </View>

      <Text style={[styles.label, { color: currentTheme.text }]}>
        Description:
      </Text>
      <Text style={[styles.description, { color: currentTheme.text }]}>
        {description}
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  back: {
    fontSize: 16,
    marginBottom: 10,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
  },
  carouselImage: {
    width: "100%",
    height: 200,
    borderRadius: 10,
  },
  rating: {
    marginBottom: 10,
    fontSize: 16,
  },
  label: {
    fontWeight: "bold",
  },
  section: {
    marginBottom: 10,
  },
  amenity: {
    marginLeft: 10,
  },
  description: {
    marginTop: 5,
  },
});

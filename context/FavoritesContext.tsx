import React, { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Hotel } from "../navigation/NavStackParams";

type FavoritesContextType = {
  favorites: Hotel[];
  addFavorite: (hotel: Hotel) => void;
  removeFavorite: (hotel: Hotel) => void;
  isFavorite: (hotel: Hotel) => boolean;
};

const FavoritesContext = createContext<FavoritesContextType | undefined>(
  undefined
);

export const FavoritesProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [favorites, setFavorites] = useState<Hotel[]>([]);

  // 🔄 Load favorites from AsyncStorage when app starts
  useEffect(() => {
    const loadFavorites = async () => {
      try {
        const stored = await AsyncStorage.getItem("favorites");
        if (stored) {
          setFavorites(JSON.parse(stored));
        }
      } catch (error) {
        console.error("Failed to load favorites from storage:", error);
      }
    };
    loadFavorites();
  }, []);

  // 💾 Save to AsyncStorage whenever favorites change
  useEffect(() => {
    const saveFavorites = async () => {
      try {
        await AsyncStorage.setItem("favorites", JSON.stringify(favorites));
      } catch (error) {
        console.error("Failed to save favorites:", error);
      }
    };
    saveFavorites();
  }, [favorites]);

  const addFavorite = (hotel: Hotel) => {
    if (!isFavorite(hotel)) {
      setFavorites((prev) => [...prev, hotel]);
    }
  };

  const removeFavorite = (hotel: Hotel) => {
    setFavorites((prev) =>
      prev.filter((h) => h.hotel.name !== hotel.hotel.name)
    );
  };

  const isFavorite = (hotel: Hotel) => {
    return favorites.some((h) => h.hotel.name === hotel.hotel.name);
  };

  return (
    <FavoritesContext.Provider
      value={{ favorites, addFavorite, removeFavorite, isFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites must be used within a FavoritesProvider");
  }
  return context;
};

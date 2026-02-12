import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { useState, useCallback } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Player } from "../types";
import { useFocusEffect } from "expo-router";
import { FontAwesome } from "@expo/vector-icons";

export default function Home() {
  const [players, setPlayers] = useState<Player[]>([]);

  const loadPlayers = async () => {
    const data = await AsyncStorage.getItem("players");
    if (data) setPlayers(JSON.parse(data));
    else setPlayers([]);
  };

  useFocusEffect(
    useCallback(() => {
      loadPlayers();
    }, [])
  );

  const renderItem = ({ item }: { item: Player }) => (
    <View style={styles.card}>
      <Image
        source={{
          uri:
            item.image ||
            "https://cdn-icons-png.flaticon.com/512/149/149071.png",
        }}
        style={styles.image}
      />

      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>

        <View style={styles.row}>
          <FontAwesome name="flag" size={14} color="#666" />
          <Text style={styles.text}> {item.nation}</Text>
        </View>

        <View style={styles.row}>
          <FontAwesome name="soccer-ball-o" size={14} color="#666" />
          <Text style={styles.text}> ถนัด: {item.foot}</Text>
        </View>

        <Text style={styles.price}>
          £{item.pricePound}  |  €{item.priceEuro}
        </Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>⚽ รายชื่อนักเตะ</Text>

      {players.length === 0 ? (
        <View style={styles.emptyBox}>
          <FontAwesome name="info-circle" size={40} color="#ccc" />
          <Text style={styles.emptyText}>ยังไม่มีข้อมูลนักเตะ</Text>
        </View>
      ) : (
        <FlatList
          data={players}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f4f6f8",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
    color: "#222",
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 15,
    marginBottom: 15,
    borderRadius: 15,
    elevation: 3, // Android shadow
    shadowColor: "#000", // iOS shadow
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 3 },
  },
  image: {
    width: 90,
    height: 90,
    borderRadius: 12,
    marginRight: 15,
  },
  info: {
    flex: 1,
    justifyContent: "center",
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
    color: "#333",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 3,
  },
  text: {
    fontSize: 14,
    color: "#555",
  },
  price: {
    marginTop: 5,
    fontSize: 15,
    fontWeight: "bold",
    color: "#2e7d32",
  },
  emptyBox: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    marginTop: 10,
    fontSize: 16,
    color: "#999",
  },
});

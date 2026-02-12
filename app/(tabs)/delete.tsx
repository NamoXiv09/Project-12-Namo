import { View, Text, FlatList, Button, StyleSheet } from "react-native";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Player } from "../types";

export default function Delete() {
  const [players, setPlayers] = useState<Player[]>([]);

  useEffect(() => {
    loadPlayers();
  }, []);

  const loadPlayers = async () => {
    const data = await AsyncStorage.getItem("players");
    if (data) setPlayers(JSON.parse(data));
  };

  const deletePlayer = async (id: string) => {
    const filtered = players.filter((item) => item.id !== id);
    setPlayers(filtered);
    await AsyncStorage.setItem("players", JSON.stringify(filtered));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ลบนักเตะ</Text>

      <FlatList
        data={players}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text>{item.name}</Text>
            <Button
              title="ลบ"
              color="red"
              onPress={() => deletePlayer(item.id)}
            />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
    backgroundColor: "#f2f2f2",
    marginBottom: 10,
    borderRadius: 10,
  },
});

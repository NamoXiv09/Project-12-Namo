import { View, FlatList, Button, Text } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { Player } from '@/types/Player';

export default function DeletePlayer() {
  const [players, setPlayers] = useState<Player[]>([]);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const data = await AsyncStorage.getItem('players');
    if (data) setPlayers(JSON.parse(data));
  };

  const deletePlayer = async (id: string) => {
    const newData = players.filter((p) => p.id !== id);
    setPlayers(newData);
    await AsyncStorage.setItem('players', JSON.stringify(newData));
  };

  return (
    <View style={{ padding: 16 }}>
      <FlatList
        data={players}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View>
            <Text>{item.name}</Text>
            <Button title="ลบ" onPress={() => deletePlayer(item.id)} />
          </View>
        )}
      />
    </View>
  );
}

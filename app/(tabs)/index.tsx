import { View, FlatList, Text } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import PlayerCard from '@/components/PlayerCard';
import { Player } from '@/app';

export default function Home() {
  const [players, setPlayers] = useState<Player[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const data = await AsyncStorage.getItem('players');
    if (data) setPlayers(JSON.parse(data));
  };

  return (
    <View style={{ padding: 16 }}>
      <FlatList
        data={players}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PlayerCard player={item} />}
        ListEmptyComponent={<Text>ยังไม่มีข้อมูลนักเตะ</Text>}
      />
    </View>
  );
}

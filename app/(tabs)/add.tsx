import { View, TextInput, Button, Text } from 'react-native';
import { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Player } from '@/types/Player';
import uuid from 'react-native-uuid';

const GBP_TO_EUR = 1.17;

export default function AddPlayer() {
  const [name, setName] = useState('');
  const [foot, setFoot] = useState<'ซ้าย' | 'ขวา' | 'สองเท้า'>('ขวา');
  const [price, setPrice] = useState('');
  const [country, setCountry] = useState('');
  const [imageUri, setImageUri] = useState('');

  const savePlayer = async () => {
    const newPlayer: Player = {
      id: uuid.v4().toString(),
      name,
      foot,
      country,
      imageUri,
      priceGBP: Number(price),
      priceEUR: Number(price) * GBP_TO_EUR,
    };

    const data = await AsyncStorage.getItem('players');
    const players = data ? JSON.parse(data) : [];
    players.push(newPlayer);

    await AsyncStorage.setItem('players', JSON.stringify(players));
    alert('เพิ่มข้อมูลสำเร็จ');
  };

  return (
    <View style={{ padding: 16 }}>
      <TextInput placeholder="ชื่อนักเตะ" onChangeText={setName} />
      <TextInput placeholder="ทีมชาติ" onChangeText={setCountry} />
      <TextInput placeholder="ราคา (GBP)" keyboardType="numeric" onChangeText={setPrice} />
      <TextInput placeholder="ลิงก์รูปภาพ" onChangeText={setImageUri} />

      <Text>ถนัดเท้า</Text>
      <Button title="ซ้าย" onPress={() => setFoot('ซ้าย')} />
      <Button title="ขวา" onPress={() => setFoot('ขวา')} />
      <Button title="สองเท้า" onPress={() => setFoot('สองเท้า')} />

      <Button title="บันทึกนักเตะ" onPress={savePlayer} />
    </View>
  );
}

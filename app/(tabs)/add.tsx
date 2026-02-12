import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  Alert,
} from "react-native";
import { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Player } from "../types";
import { Picker } from "@react-native-picker/picker";

export default function Add() {
  const [name, setName] = useState("");
  const [foot, setFoot] = useState("เท้าขวา");
  const [price, setPrice] = useState("");
  const [nation, setNation] = useState("");
  const [image, setImage] = useState("");

  const convertToEuro = (pound: number) => {
    return (pound * 1.17).toFixed(2); // อัตราแปลงตัวอย่าง
  };

  const savePlayer = async () => {
    if (!name || !price) {
      Alert.alert("กรุณากรอกข้อมูลให้ครบ");
      return;
    }

    const newPlayer: Player = {
      id: Date.now().toString(),
      name,
      foot,
      pricePound: price,
      priceEuro: convertToEuro(Number(price)),
      nation,
      image,
    };

    const oldData = await AsyncStorage.getItem("players");
    const players = oldData ? JSON.parse(oldData) : [];

    players.push(newPlayer);

    await AsyncStorage.setItem("players", JSON.stringify(players));
    Alert.alert("บันทึกสำเร็จ");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>เพิ่มข้อมูลนักเตะ</Text>

      <TextInput
        placeholder="ชื่อนักเตะ"
        style={styles.input}
        onChangeText={setName}
      />

      <Picker selectedValue={foot} onValueChange={setFoot}>
        <Picker.Item label="เท้าขวา" value="เท้าขวา" />
        <Picker.Item label="เท้าซ้าย" value="เท้าซ้าย" />
        <Picker.Item label="สองเท้า" value="สองเท้า" />
      </Picker>

      <TextInput
        placeholder="ราคา (£)"
        keyboardType="numeric"
        style={styles.input}
        onChangeText={setPrice}
      />

      <TextInput
        placeholder="ทีมชาติ"
        style={styles.input}
        onChangeText={setNation}
      />

      <TextInput
        placeholder="ลิงก์รูปภาพ"
        style={styles.input}
        onChangeText={setImage}
      />

      <Button title="บันทึก" onPress={savePlayer} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    marginBottom: 10,
    borderRadius: 8,
  },
});

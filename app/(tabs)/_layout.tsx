import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          title: 'นักเตะ',
          tabBarIcon: ({ color }) => (
            <Ionicons name="football" size={22} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="add"
        options={{
          title: 'เพิ่มนักเตะ',
          tabBarIcon: ({ color }) => (
            <Ionicons name="add-circle" size={22} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="delete"
        options={{
          title: 'ลบข้อมูล',
          tabBarIcon: ({ color }) => (
            <Ionicons name="trash" size={22} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

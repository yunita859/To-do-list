import { View, Text, FlatList, TouchableOpacity, Image } from 'react-native';
import React, { useState, useCallback } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CheckCircle2, Settings } from "lucide-react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter, useFocusEffect } from "expo-router";

export default function CompletedTasks() {
  const [completedTasks, setCompletedTasks] = useState([]);
  const [fullName, setFullName] = useState("Kinetic Flow");
  const [profileImage, setProfileImage] = useState('https://i.pravatar.cc/100');
  const router = useRouter();

  const getCompletedData = async () => {
    try {
      const data = await AsyncStorage.getItem("completedTodo");
      if (data) setCompletedTasks(JSON.parse(data));
    } catch (error) {
      console.log("Error loading completed tasks:", error);
    }
  };

  const loadProfile = async () => {
    try {
      const savedName = await AsyncStorage.getItem("userFullName");
      const savedPhoto = await AsyncStorage.getItem("userPhoto");
      if (savedName) setFullName(savedName);
      if (savedPhoto) setProfileImage(savedPhoto);
    } catch (error) {
      console.log("Error loading profile:", error);
    }
  };

  const clearArchive = async () => {
    try {
      await AsyncStorage.removeItem("completedTodo");
      setCompletedTasks([]);
    } catch (error) {
      console.log("Error clearing archive:", error);
    }
  };
 
  useFocusEffect(
    useCallback(() => {
      getCompletedData();
      loadProfile();
    }, [])
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F9FAFB' }}>
      <View style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 20,
        paddingVertical: 15,
      }}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <TouchableOpacity onPress={() => router.push('/profile')}>
            <Image
              source={{ uri: profileImage }} 
              style={{ width: 42, height: 42, borderRadius: 21, backgroundColor: '#E5E7EB' }}
            />
          </TouchableOpacity>
          <Text style={{ fontSize: 18, fontWeight: "700", marginLeft: 12, color: '#111827' }}>{fullName}</Text>
        </View>
        <Settings color="#666" size={24} onPress={() => router.push('/pengaturan')} />
      </View>

      <View style={{ paddingHorizontal: 20, paddingVertical: 10, marginBottom: 10 }}>
        <Text style={{ color: '#6689c6', fontSize: 12, fontWeight: '700', letterSpacing: 1.2 }}>TASK HISTORY</Text>
        <Text style={{ fontSize: 40, fontWeight: '400', color: '#2b2c2e' }}>Completed</Text>
      </View>

      <FlatList
        data={completedTasks}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 50 }}
        renderItem={({ item }) => {
          let task;
          try {
            task = typeof item === 'string' ? JSON.parse(item) : item;
          } catch (e) {
            return null;
          }
          
          if (!task) return null;

          return (
            <View style={{
              backgroundColor: '#F3F4F6',
              padding: 20,
              borderRadius: 24,
              marginBottom: 12,
              flexDirection: 'row',
              alignItems: 'center',
              opacity: 0.7 
            }}>
              <CheckCircle2 color="#10B981" size={28} />
              <View style={{ marginLeft: 15 }}>
                <Text style={{ 
                  fontSize: 16, 
                  color: '#6B7280', 
                  fontWeight: '600', 
                  textDecorationLine: 'line-through'
                }}>
                  {task.title}
                </Text>
                <Text style={{ fontSize: 12, color: '#9CA3AF' }}>Selesai pada {task.date} {task.month}</Text>
              </View>
            </View>
          );
        }}
        ListEmptyComponent={
          <Text style={{ textAlign: 'center', marginTop: 50, color: '#9CA3AF' }}>Belum ada tugas selesai.</Text>
        }
      />
    </SafeAreaView>
  );
}
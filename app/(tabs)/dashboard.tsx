import { View, Text, Image, FlatList, TouchableOpacity } from 'react-native';
import React, { useState, useEffect, useCallback } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Settings, Plus, Circle, Clock, CheckCircle2 } from "lucide-react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter, useFocusEffect } from "expo-router";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [fullName, setFullName] = useState("Kinetic Flow");
  const [profileImage, setProfileImage] = useState('https://i.pravatar.cc/100');
  const router = useRouter();

  const getDataTodo = async () => {
    try {
      const data = await AsyncStorage.getItem("todo");
      if (data !== null) {
        setTasks(JSON.parse(data));
      } else {
        setTasks([]);
      }
    } catch (error) {
      console.log("Error loading tasks:", error);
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

  const completeTask = async (index) => {
    try {
      const currentTasks = [...tasks];
      const taskToComplete = currentTasks[index];
      const completedData = await AsyncStorage.getItem("completedTodo");
      let completedList = completedData ? JSON.parse(completedData) : [];
      
      completedList.push(taskToComplete);
      await AsyncStorage.setItem("completedTodo", JSON.stringify(completedList));

      currentTasks.splice(index, 1);
      setTasks(currentTasks);
      await AsyncStorage.setItem("todo", JSON.stringify(currentTasks));
      
      alert("Tugas berhasil diselesaikan!");
    } catch (error) {
      console.log("Error completing task:", error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getDataTodo();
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
          /></TouchableOpacity>
          <Text style={{ fontSize: 18, fontWeight: "700", marginLeft: 12, color: '#111827' }}>{fullName}</Text>
        </View>
        <Settings onPress={() => router.push ('/pengaturan')} color="#666" size={24} />
      </View>

      <View style={{ paddingHorizontal: 20, paddingVertical: 10, marginBottom: 10 }}>
        <Text style={{ color: '#9CA3AF', fontSize: 12, fontWeight: '700', letterSpacing: 1.2 }}>DAILY MOMENTUM</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
          <Text style={{ fontSize: 56, fontWeight: '800', color: '#111827' }}>84%</Text>
          <View style={{ marginLeft: 20, justifyContent: 'center' }}>
            <Text style={{ fontWeight: '700', color: '#6366F1', fontSize: 18 }}>Focusing</Text>
            <Text style={{ color: '#6B7280', fontSize: 14, marginTop: 2 }}>{tasks.length} tasks today</Text>
          </View>
        </View>
      </View>

      <View style={{ 
        flexDirection: 'row', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        paddingHorizontal: 20, 
        marginVertical: 15 
      }}>
        <Text style={{ fontSize: 26, fontWeight: '800', color: '#111827' }}>Today</Text>
        <TouchableOpacity 
          onPress={() => router.push('/completed')} 
          style={{ backgroundColor: '#E5E7EB', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 }}
        >
          <Text style={{ fontSize: 11, fontWeight: '800', color: '#4B5563' }}>{tasks.length} TASKS</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 100 }}
        renderItem={({ item, index }) => {
          let taskObj;
          try {
            taskObj = typeof item === 'string' ? JSON.parse(item) : item;
          } catch (e) {
            return null; 
          }

          if (!taskObj) return null;

          return (
            <View 
              style={{
                backgroundColor: '#FFFFFF',
                padding: 20,
                borderRadius: 24,
                marginBottom: 12,
                elevation: 2,
                flexDirection: 'row',
                alignItems: 'center'
              }}>

              <TouchableOpacity onPress={() => completeTask(index)}>
                <Circle color="#D1D5DB" size={28} />
              </TouchableOpacity>

              <TouchableOpacity 
                style={{ marginLeft: 15, flex: 1 }}
                onPress={() => router.push({
                  pathname: "/taksdetail", 
                  params: { id: index, data: JSON.stringify(taskObj) } 
                })}
              >
                <View style={{ 
                  backgroundColor: taskObj.intensity === 'High Priority' ? '#FCE7F3' : '#E0E7FF', 
                  alignSelf: 'flex-start', 
                  paddingHorizontal: 8, 
                  paddingVertical: 2, 
                  borderRadius: 8, 
                  marginBottom: 4 
                }}>
                  <Text style={{ fontSize: 10, color: taskObj.intensity === 'High Priority' ? '#EC4899' : '#6366F1', fontWeight: 'bold' }}>
                    {taskObj.intensity ? taskObj.intensity.toUpperCase() : 'NORMAL'}
                  </Text>
                </View>
                <Text style={{ fontSize: 16, color: '#374151', fontWeight: '600' }}>{taskObj.title}</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 6 }}>
                  <Clock color="#9CA3AF" size={12} />
                  <Text style={{ fontSize: 12, color: '#9CA3AF', marginLeft: 4 }}>{taskObj.date} {taskObj.month}</Text>
                </View>
              </TouchableOpacity>
            </View>
          );
        }}
      />

      <TouchableOpacity 
        style={{
          position: 'absolute', bottom: 30, right: 25,
          backgroundColor: '#6366F1', width: 64, height: 64, borderRadius: 32,
          justifyContent: 'center', alignItems: 'center', elevation: 8,
        }}
        onPress={() => router.push('/addtaks')} 
      >
        <Plus color="#fff" size={32} />
      </TouchableOpacity>
    </SafeAreaView>
  );
}
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, SafeAreaView, TextInput } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ChevronLeft, Pencil, Calendar, Clock, Trash2, CheckCircle2, Save, X } from "lucide-react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function TaskDetail() {
  const router = useRouter();
  const params = useLocalSearchParams();
  
  // Parse data awal
  const initialTask = params.data ? JSON.parse(params.data) : null;
  const taskId = params.id;

  // State untuk mode edit dan data yang diedit
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(initialTask?.title || "");
  const [editedContext, setEditedContext] = useState(initialTask?.context || "");

  // Fungsi Simpan Perubahan
  const saveChanges = async () => {
    try {
      const existing = await AsyncStorage.getItem("todo");
      if (existing) {
        let tasks = JSON.parse(existing);
 
        const updatedTask = {
          ...JSON.parse(tasks[taskId]), 
          title: editedTitle,
          context: editedContext,
        };

        tasks[taskId] = JSON.stringify(updatedTask);
        await AsyncStorage.setItem("todo", JSON.stringify(tasks));
        
        setIsEditing(false);
        alert("Perubahan disimpan!");
      }
    } catch (e) { console.log(e); }
  };

  const deleteTask = async () => {
    try {
      const existing = await AsyncStorage.getItem("todo");
      if (existing) {
        let tasks = JSON.parse(existing);
        tasks.splice(taskId, 1);
        await AsyncStorage.setItem("todo", JSON.stringify(tasks));
        router.back();
      }
    } catch (e) { console.log(e); }
  };

  if (!initialTask) return null;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F9FAFB' }}>
      <View style={{ 
        flexDirection: 'row', 
        justifyContent: 'space-between', 
        padding: 20, 
        alignItems: 'center', 
        marginTop: 10
      }}>
        <TouchableOpacity onPress={() => router.back()}>
          <ChevronLeft color="#111827" size={28} />
        </TouchableOpacity>
        
        <Text style={{ fontSize: 18, fontWeight: '700', color: '#111827' }}>Task Detail</Text>
        
        {isEditing ? (
          <TouchableOpacity onPress={() => setIsEditing(false)}>
            <X color="#EF4444" size={24} />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={() => setIsEditing(true)}>
            <Pencil color="#6366F1" size={22} />
          </TouchableOpacity>
        )}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 25 }}>

        <View style={{ flexDirection: 'row', marginBottom: 20 }}>
          <View style={{ backgroundColor: '#FCE7F3', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12, marginRight: 10 }}>
            <Text style={{ color: '#EC4899', fontWeight: 'bold', fontSize: 12 }}>{initialTask.intensity.toUpperCase()}</Text>
          </View>
          <View style={{ backgroundColor: '#E0E7FF', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 }}>
            <Text style={{ color: '#6366F1', fontWeight: 'bold', fontSize: 12 }}>DEEP WORK</Text>
          </View>
        </View>

        {isEditing ? (
          <TextInput
            style={{ fontSize: 28, fontWeight: '800', color: '#111827', marginBottom: 25, borderBottomWidth: 1, borderColor: '#6366F1', paddingBottom: 5 }}
            value={editedTitle}
            onChangeText={setEditedTitle}
            multiline
          />
        ) : (
          <Text style={{ fontSize: 32, fontWeight: '800', color: '#111827', marginBottom: 25 }}>{editedTitle}</Text>
        )}

        <View style={{ flexDirection: 'row', marginBottom: 40 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: 25 }}>
            <Calendar color="#6366F1" size={20} />
            <Text style={{ marginLeft: 8, color: '#4B5563', fontWeight: '600' }}>{initialTask.month} {initialTask.date}, {initialTask.year}</Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Clock color="#6366F1" size={20} />
            <Text style={{ marginLeft: 8, color: '#4B5563', fontWeight: '600' }}>10:30 AM</Text>
          </View>
        </View>

        <Text style={{ fontSize: 12, color: '#9CA3AF', fontWeight: '800', letterSpacing: 1, marginBottom: 15 }}>PROJECT SCOPE</Text>
        {isEditing ? (
          <TextInput
            style={{ fontSize: 16, color: '#4B5563', lineHeight: 26, marginBottom: 30, backgroundColor: '#fff', padding: 15, borderRadius: 12, borderWidth: 1, borderColor: '#E5E7EB' }}
            value={editedContext}
            onChangeText={setEditedContext}
            multiline
            placeholder="Add details here..."
          />
        ) : (
          <Text style={{ fontSize: 16, color: '#4B5563', lineHeight: 26, marginBottom: 30 }}>
            {editedContext || "No additional details provided."}
          </Text>
        )}

        <View style={{ flexDirection: 'row', marginTop: 20, marginBottom: 40 }}>
          {isEditing ? (
            <TouchableOpacity 
              onPress={saveChanges} 
              style={{ backgroundColor: '#10B981', flex: 1, padding: 18, borderRadius: 20, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}
            >
              <Save color="#fff" size={20} style={{ marginRight: 10 }} />
              <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Simpan Perubahan</Text>
            </TouchableOpacity>
          ) : (
            <>
              <TouchableOpacity onPress={deleteTask} style={{ backgroundColor: '#fff', padding: 18, borderRadius: 20, marginRight: 15, borderWidth: 1, borderColor: '#E5E7EB' }}>
                <Trash2 color="#EF4444" size={24} />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => router.back()} style={{ backgroundColor: '#6366F1', flex: 1, padding: 18, borderRadius: 20, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
                <CheckCircle2 color="#fff" size={20} style={{ marginRight: 10 }} />
                <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Mark as Complete</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
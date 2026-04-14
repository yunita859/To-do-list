import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ScrollView, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft, User, ShieldCheck, Palette, Globe, Info, ChevronRight } from "lucide-react-native";

export default function pengaturan() {
  const router = useRouter();

  const SettingItem = ({ icon: Icon, label, onPress }) => (
    <TouchableOpacity 
      onPress={onPress}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F3F4F6',
        paddingVertical: 16,
        paddingHorizontal: 16,
        borderRadius: 16,
        marginBottom: 10,
      }}>
      <Icon color="#4B5563" size={20} style={{ marginRight: 12 }} />
      <Text style={{ flex: 1, fontSize: 15, fontWeight: '600', color: '#1F2937' }}>{label}</Text>
      <ChevronRight color="#D1D5DB" size={20} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F9FAFB' }}>
      <View style={{ paddingHorizontal: 25, paddingTop: 20 }}>
        <TouchableOpacity onPress={() => router.back()} style={{ marginBottom: 20 }}>
          <ChevronLeft color="#111827" size={28} />
        </TouchableOpacity>
        <Text style={{ fontSize: 11, fontWeight: '800', color: '#2563EB', letterSpacing: 1, marginBottom: 5 }}>PERSONALIZE WORKSPACE</Text>
        <Text style={{ fontSize: 42, fontWeight: '800', color: '#111827', marginBottom: 15 }}>Settings</Text>
        <Text style={{ fontSize: 15, color: '#6B7280', lineHeight: 22 }}>
          Refine your creative environment. Manage your identity, visual preferences, and localized experience within the digital atelier.
        </Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 25, paddingTop: 30, paddingBottom: 50 }}>
        <View style={{ backgroundColor: '#fff', borderRadius: 24, padding: 20, marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 5 }}>
            <User color="#2563EB" size={24} style={{ marginRight: 10 }} />
            <Text style={{ fontSize: 20, fontWeight: '800', color: '#111827' }}>Akun</Text>
          </View>
          <Text style={{ fontSize: 13, color: '#6B7280', marginBottom: 20 }}>Manage your profile and subscription status</Text>
          
          <SettingItem icon={User} label="Informasi Profil" onPress={() => router.push('/editprofile')} />
          <SettingItem icon={ShieldCheck} label="Keamanan" onPress={() => router.push('/keamanan')} />
        </View>

        <View style={{ backgroundColor: '#fff', borderRadius: 24, padding: 20, marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 5 }}>
            <Palette color="#2563EB" size={24} style={{ marginRight: 10 }} />
            <Text style={{ fontSize: 20, fontWeight: '800', color: '#111827' }}>Tampilan</Text>
          </View>
          <Text style={{ fontSize: 13, color: '#6B7280', marginBottom: 20 }}>Customize themes and typography</Text>
          
          <TouchableOpacity style={{
            backgroundColor: '#2563EB',
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            height: 50,
            borderRadius: 100,
            marginBottom: 20
          }}>
            <Text style={{ color: '#fff', fontWeight: '700', fontSize: 14 }}>Buka Galeri Tema</Text>
            <ChevronRight color="#fff" size={16} style={{ marginLeft: 5 }} />
          </TouchableOpacity>

          <View style={{ height: 120, borderRadius: 16, overflow: 'hidden', backgroundColor: '#E5E7EB' }}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809' }} 
              style={{ width: '100%', height: '100%' }}
              resizeMode="cover"
            />
            <View style={{ position: 'absolute', bottom: 15, left: 15, right: 15, backgroundColor: 'rgba(255,255,255,0.9)', height: 35, borderRadius: 10, justifyContent: 'center', paddingHorizontal: 10 }}>
               <View style={{ height: 4, width: 40, backgroundColor: '#2563EB', borderRadius: 2 }} />
            </View>
          </View>
        </View>

        <View style={{ backgroundColor: '#F3F4F6', borderRadius: 20, padding: 20, marginBottom: 15, flexDirection: 'row', alignItems: 'center' }}>
          <View style={{ backgroundColor: '#DBEAFE', padding: 10, borderRadius: 100, marginRight: 15 }}>
            <Globe color="#2563EB" size={20} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 16, fontWeight: '700', color: '#1F2937' }}>Bahasa</Text>
            <Text style={{ fontSize: 12, color: '#6B7280' }}>Indonesia (ID)</Text>
          </View>
          <TouchableOpacity>
            <Text style={{ color: '#2563EB', fontWeight: '700', fontSize: 13 }}>Ubah</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={{ backgroundColor: '#E5E7EB', borderRadius: 20, padding: 20, flexDirection: 'row', alignItems: 'center' }}>
          <View style={{ backgroundColor: '#D1D5DB', padding: 10, borderRadius: 100, marginRight: 15 }}>
            <Info color="#4B5563" size={20} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 16, fontWeight: '700', color: '#1F2937' }}>Tentang Aplikasi</Text>
            <Text style={{ fontSize: 12, color: '#6B7280' }}>v2.4.0 • Enterprise Edition</Text>
          </View>
          <ChevronRight color="#9CA3AF" size={20} />
        </TouchableOpacity>

        <View style={{ alignItems: 'center', marginTop: 50 }}>
          <Text style={{ fontSize: 18, fontWeight: '800', color: '#9CA3AF', marginBottom: 5 }}>SmartNote</Text>
          <Text style={{ fontSize: 10, fontWeight: '800', color: '#9CA3AF', letterSpacing: 1, marginBottom: 15 }}>DESIGNED FOR DIGITAL CRAFTSMEN</Text>
          <View style={{ flexDirection: 'row' }}>
            <Text style={{ fontSize: 12, color: '#6B7280', marginHorizontal: 10 }}>Privacy</Text>
            <Text style={{ fontSize: 12, color: '#6B7280', marginHorizontal: 10 }}>Terms</Text>
            <Text style={{ fontSize: 12, color: '#6B7280', marginHorizontal: 10 }}>Support</Text>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
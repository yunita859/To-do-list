import React, { useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ScrollView, Switch, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft, Key, ShieldCheck, Smartphone, Laptop, Tablet, History, Lock, Bell, ChevronRight, LogOut } from "lucide-react-native";

export default function keamanan() {
  const router = useRouter();
  const [is2FAEnabled, setIs2FAEnabled] = useState(true);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F9FAFB' }}>
      <View style={{ paddingHorizontal: 25, paddingTop: 20, paddingBottom: 10 }}>
        <TouchableOpacity onPress={() => router.back()} style={{ marginBottom: 20 }}>
          <ChevronLeft color="#111827" size={28} />
        </TouchableOpacity>
        <Text style={{ fontSize: 32, fontWeight: '800', color: '#111827', marginBottom: 8 }}>Pusat Keamanan</Text>
        <Text style={{ fontSize: 14, color: '#6B7280', lineHeight: 20 }}>
          Lindungi catatan dan ide kreatif Anda dengan protokol keamanan tingkat lanjut.
        </Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 25, paddingBottom: 40 }}>

        <View style={{ backgroundColor: '#fff', borderRadius: 24, padding: 20, marginTop: 20, elevation: 1, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 10 }}>
          <View style={{ backgroundColor: '#F0F9FF', padding: 10, borderRadius: 12, alignSelf: 'flex-start', marginBottom: 15 }}>
            <Key color="#0EA5E9" size={22} />
          </View>
          <Text style={{ fontSize: 18, fontWeight: '700', color: '#111827', marginBottom: 5 }}>Ubah Kata Sandi</Text>
          <Text style={{ fontSize: 12, color: '#9CA3AF', marginBottom: 15 }}>
            Terakhir diperbarui 3 bulan yang lalu. Gunakan kombinasi simbol dan angka untuk keamanan maksimal.
          </Text>
          <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={{ color: '#2563EB', fontWeight: '700', fontSize: 13 }}>Perbarui Sekarang</Text>
            <ChevronRight color="#2563EB" size={16} style={{ marginLeft: 4 }} />
          </TouchableOpacity>
        </View>

        <View style={{ backgroundColor: '#fff', borderRadius: 24, padding: 20, marginTop: 15, elevation: 1 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <View style={{ backgroundColor: '#EEF2FF', padding: 10, borderRadius: 12, marginBottom: 15 }}>
              <ShieldCheck color="#6366F1" size={22} />
            </View>
            <Switch
              trackColor={{ false: "#D1D5DB", true: "#2563EB" }}
              thumbColor="#fff"
              onValueChange={() => setIs2FAEnabled(!is2FAEnabled)}
              value={is2FAEnabled}
            />
          </View>
          <Text style={{ fontSize: 18, fontWeight: '700', color: '#111827', marginBottom: 5 }}>Otentikasi Dua Faktor (2FA)</Text>
          <Text style={{ fontSize: 12, color: '#9CA3AF', marginBottom: 15 }}>
            Tambahkan lapisan keamanan ekstra pada akun Anda dengan kode verifikasi dari perangkat seluler.
          </Text>
          <View style={{ backgroundColor: '#F3F4F6', padding: 12, borderRadius: 12, flexDirection: 'row', alignItems: 'center' }}>
            <ShieldCheck color="#9CA3AF" size={16} />
            <Text style={{ marginLeft: 8, fontSize: 11, fontWeight: '700', color: '#6B7280', letterSpacing: 0.5 }}>AKTIF: GOOGLE AUTHENTICATOR</Text>
          </View>
        </View>

        <View style={{ backgroundColor: '#fff', borderRadius: 24, padding: 20, marginTop: 15, elevation: 1 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <Text style={{ fontSize: 18, fontWeight: '700', color: '#111827' }}>Perangkat Terhubung</Text>
            <TouchableOpacity>
              <Text style={{ fontSize: 12, color: '#EF4444', fontWeight: '700', textAlign: 'right' }}>Keluar dari Semua Sesi</Text>
            </TouchableOpacity>
          </View>

          {[
            { name: "MacBook Pro 14\"", info: "Jakarta, Indonesia • Safari", icon: Laptop, current: true },
            { name: "iPhone 15 Pro", info: "Bandung, Indonesia • SmartNote App v2.4.1", icon: Smartphone },
            { name: "iPad Pro 12.9\"", info: "Jakarta, Indonesia • SmartNote App v2.4.1", icon: Tablet }
          ].map((device, idx) => (
            <View key={idx} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: idx === 2 ? 0 : 20 }}>
              <View style={{ backgroundColor: '#F3F4F6', padding: 10, borderRadius: 12, marginRight: 15 }}>
                <device.icon color="#4B5563" size={20} />
              </View>
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text style={{ fontSize: 14, fontWeight: '700', color: '#111827' }}>{device.name}</Text>
                  {device.current && (
                    <View style={{ backgroundColor: '#DBEAFE', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6, marginLeft: 8 }}>
                      <Text style={{ fontSize: 9, color: '#2563EB', fontWeight: '800' }}>SESI INI</Text>
                    </View>
                  )}
                </View>
                <Text style={{ fontSize: 11, color: '#9CA3AF', marginTop: 2 }}>{device.info}</Text>
              </View>
              <TouchableOpacity>
                <LogOut color="#9CA3AF" size={18} />
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {[
          { label: "Log Aktivitas", sub: "Lihat riwayat login dan perubahan keamanan akun Anda.", icon: History, action: "LIHAT LOG" },
          { label: "Enkripsi Data", sub: "Aktifkan enkripsi end-to-end untuk catatan sensitif Anda.", icon: Lock, action: "KONFIGURASI" },
          { label: "Notifikasi Login", sub: "Dapatkan peringatan instan jika ada akses mencurigakan.", icon: Bell, action: "ATUR NOTIFIKASI" }
        ].map((item, idx) => (
          <View key={idx} style={{ backgroundColor: '#F3F4F6', borderRadius: 20, padding: 20, marginTop: 15 }}>
            <item.icon color="#4B5563" size={20} style={{ marginBottom: 12 }} />
            <Text style={{ fontSize: 14, fontWeight: '700', color: '#111827', marginBottom: 4 }}>{item.label}</Text>
            <Text style={{ fontSize: 12, color: '#6B7280', marginBottom: 12 }}>{item.sub}</Text>
            <TouchableOpacity>
              <Text style={{ fontSize: 11, fontWeight: '800', color: '#2563EB' }}>{item.action}</Text>
            </TouchableOpacity>
          </View>
        ))}

        <View style={{ alignItems: 'center', marginTop: 40, marginBottom: 20 }}>
          <Text style={{ fontSize: 14, fontWeight: '700', color: '#111827' }}>Butuh Bantuan?</Text>
          <Text style={{ fontSize: 12, color: '#6B7280', textAlign: 'center', marginTop: 4, paddingHorizontal: 40 }}>
            Hubungi tim dukungan kami jika Anda menemukan aktivitas yang tidak sah.
          </Text>
          <View style={{ flexDirection: 'row', marginTop: 20 }}>
            <TouchableOpacity style={{ backgroundColor: '#E5E7EB', paddingVertical: 12, paddingHorizontal: 25, borderRadius: 100, marginRight: 10 }}>
              <Text style={{ fontWeight: '700', fontSize: 12, color: '#4B5563' }}>Pusat Bantuan</Text>
            </TouchableOpacity>
            <TouchableOpacity style={{ backgroundColor: '#0056B3', paddingVertical: 12, paddingHorizontal: 25, borderRadius: 100 }}>
              <Text style={{ fontWeight: '700', fontSize: 12, color: '#fff' }}>Kontak Support</Text>
            </TouchableOpacity>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
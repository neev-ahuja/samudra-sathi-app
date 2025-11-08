import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ProfileScreen() {
  return (
    <ScrollView style={styles.container}>
      
      {/* Profile Header */}
      <View style={styles.header}>
        <Image 
          source={{ uri: 'https://i.pravatar.cc/150?img=3' }} 
          style={styles.avatar} 
        />
        <Text style={styles.name}>Neev Ahuja</Text>
        <Text style={styles.email}>neev.ahuja@example.com</Text>
      </View>

      {/* Actions */}
      <View style={styles.card}>
        <TouchableOpacity style={styles.row}>
          <Ionicons name="person-circle-outline" size={24} color="#ff6b35" style={styles.icon} />
          <Text style={styles.rowText}>Edit Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.row}>
          <Ionicons name="shield-checkmark-outline" size={24} color="#4cc9f0" style={styles.icon} />
          <Text style={styles.rowText}>Privacy & Security</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.row}>
          <Ionicons name="settings-outline" size={24} color="#fcbf49" style={styles.icon} />
          <Text style={styles.rowText}>App Settings</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.row}>
          <Ionicons name="help-circle-outline" size={24} color="#06d6a0" style={styles.icon} />
          <Text style={styles.rowText}>Help & Support</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.row, styles.logoutRow]}>
          <Ionicons name="log-out-outline" size={24} color="#ff4757" style={styles.icon} />
          <Text style={[styles.rowText, styles.logoutText]}>Logout</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0d1117',
  },
  header: {
    alignItems: 'center',
    paddingVertical: 30,
    backgroundColor: '#161b22',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginBottom: 20,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#ff6b35',
  },
  name: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 4,
  },
  email: {
    color: '#bbb',
    fontSize: 14,
  },
  card: {
    marginHorizontal: 16,
    backgroundColor: '#161b22',
    borderRadius: 12,
    paddingVertical: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#232c3d',
  },
  rowText: {
    color: '#fff',
    fontSize: 16,
    marginLeft: 12,
    fontWeight: '500',
  },
  icon: {
    width: 28,
    textAlign: 'center',
  },
  logoutRow: {
    borderBottomWidth: 0,
  },
  logoutText: {
    color: '#ff4757',
    fontWeight: '700',
  },
});

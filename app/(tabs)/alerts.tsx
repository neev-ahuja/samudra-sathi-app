import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

const alertsData = [
  {
    id: '1',
    type: 'warning',
    title: 'High Wave Alert',
    message: '3m waves expected near Chennai coast.',
    time: '10 mins ago',
  },
  {
    id: '2',
    type: 'storm',
    title: 'Cyclone Warning',
    message: 'Cyclone developing near Bay of Bengal.',
    time: '1 hour ago',
  },
  {
    id: '3',
    type: 'flood',
    title: 'Flood Risk',
    message: 'Heavy rainfall may cause flooding in Kerala.',
    time: '3 hours ago',
  },
];

const getIcon = (type: string) => {
  switch (type) {
    case 'warning':
      return { name: 'warning', color: '#ffb703' };
    case 'storm':
      return { name: 'thunderstorm', color: '#ff4757' };
    case 'flood':
      return { name: 'water', color: '#0077b6' };
    default:
      return { name: 'alert-circle', color: '#999' };
  }
};

export default function AlertsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Latest Alerts</Text>
      
      <FlatList
        data={alertsData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const icon = getIcon(item.type);
          return (
            <View style={styles.card}>
              <Ionicons name={icon.name as any} size={28} color={icon.color} style={styles.icon} />
              <View style={styles.textContainer}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.message}>{item.message}</Text>
                <Text style={styles.time}>{item.time}</Text>
              </View>
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0d1117',
    padding: 20,
  },
  header: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 20,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#161b22',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: 'center',
  },
  icon: {
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 2,
  },
  message: {
    color: '#ccc',
    fontSize: 14,
    marginBottom: 4,
  },
  time: {
    color: '#aaa',
    fontSize: 12,
  },
});

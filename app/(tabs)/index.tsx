  import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from 'axios';
import * as Location from 'expo-location'; // Import expo-location
import React, { useEffect, useState } from 'react';
import {
  Alert,
  Dimensions,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import MapView, { Marker, Region } from 'react-native-maps';
import { SafeAreaView } from 'react-native-safe-area-context';

  const { width, height } = Dimensions.get('window');

  const backendUrl = "https://nv13cb1d-8000.inc1.devtunnels.ms/";
  
    const api = axios.create({
    baseURL: backendUrl,
  });

  api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem("accessToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});


  const INCOIS_HOME_SCREEN = () => {
    const [notifications, setNotifications] = useState(1);
    const [activeWarnings, setActiveWarnings] = useState(3);
    const [userLocation, setUserLocation] = useState<Region>({
      latitude: 17.4339, // Default to Hyderabad
      longitude: 78.3845,
      latitudeDelta: 0.0922,
      longitudeDelta: 0.0421,
    });
    const [isMockLocation, setIsMockLocation] = useState(true);

    // API login effect (unchanged)
    useEffect(() => {
      (async () => {
        try {
            const response = await api.post("api/users/login/", {
                    email: "admin@admin.admin",
                    password: "admin",
                  });

          if (response.status === 200) {
            const token = response.data.access; // adjust key as per your API
            await AsyncStorage.setItem("accessToken", token);
            Alert.alert("Login Successful");
          }
        } catch (error : any) {
          console.error("Login Error:", error.response?.data || error.message);
          Alert.alert("Login Failed");
        }
      })();
    }, []);

    // Location tracking effect
    useEffect(() => {
      const startLocationTracking = async () => {
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          Alert.alert('Permission to access location was denied');
          return;
        }
        console.log('Location permission granted');

        const subscription = await Location.watchPositionAsync(
          {
            accuracy: Location.Accuracy.High,
            timeInterval: 5000, // Update every 5 seconds
            distanceInterval: 10, // Update every 10 meters
          },
          (location) => {
            const { latitude, longitude } = location.coords;
            console.log('New location:', latitude, longitude);
            setUserLocation(prevLocation => ({
              ...prevLocation,
              latitude,
              longitude,
            }));
            setIsMockLocation(false); 
          }
        );

        return () => {
          subscription.remove();
          console.log('Location tracking stopped');
        };
      };

      startLocationTracking();
    }, []);

    // All other component functions and the return JSX remain the same
    const handleReportHazard = () => {
      Alert.alert('Report Hazard', 'Navigate to hazard reporting screen');
    };

    const handleNearbyHazards = () => {
      Alert.alert('Nearby Hazards', 'Opening nearby hazards view...');
    };

    const handleLatestAlerts = () => {
      Alert.alert('Latest Alerts', 'Opening alerts view...');
    };

    const handleMyReports = () => {
      Alert.alert('My Reports', 'View your submitted reports...');
    };

    const handleMapTap = () => {
      Alert.alert('Map', 'Opening full situational overview map...');
    };

    const handleKnowledgeHub = (title: string) => {
      Alert.alert(title, 'Opening knowledge resource...');
    };

    const mockHazards = [
      { id: 1, latitude: userLocation.latitude + 0.005, longitude: userLocation.longitude - 0.008, title: 'High Waves' },
      { id: 2, latitude: userLocation.latitude - 0.01, longitude: userLocation.longitude + 0.015, title: 'Coastal Flooding' },
      { id: 3, latitude: userLocation.latitude - 0.003, longitude: userLocation.longitude + 0.005, title: 'Debris on Beach' },
    ];

    return (
      <SafeAreaView style={styles.container}>
        <StatusBar hidden={true} />
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.logoContainer}>
              <Text style={styles.logoText}>Samudra Sathi</Text>
            </View>
          </View>
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.notificationIcon}>
              <Ionicons name="notifications" size={24} color="#fff" />
              {notifications > 0 && <View style={styles.notificationDot} />}
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          
          {/* Situational Overview Map */}
          <View style={styles.section}>
            <TouchableOpacity style={styles.mapContainer} onPress={handleMapTap} activeOpacity={1}>
              <View style={styles.mapContent}>
                <View style={styles.warningBanner}>
                  <Ionicons name="warning" size={16} color="#fff" />
                  <Text style={styles.warningText}>
                    {activeWarnings} Active Coastal Flood Warnings Near You
                  </Text>
                </View>
                
                <MapView
                  style={styles.mapArea}
                  region={userLocation}
                  showsUserLocation={true}
                  followsUserLocation={true}
                  minZoomLevel={12}
                  scrollEnabled={false}
                  zoomEnabled={false}
                >
                  {mockHazards.map(hazard => (
                    <Marker
                      key={hazard.id}
                      coordinate={{ latitude: hazard.latitude, longitude: hazard.longitude }}
                      title={hazard.title}
                      pinColor="#ff4757"
                    />
                  ))}
                </MapView>
                
                {/* Map options */}
                <TouchableOpacity style={styles.mapOptions}>
                  <Ionicons name="ellipsis-vertical" size={20} color="#fff" />
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          </View>

          {/* Quick Actions */}
          <View style={styles.section}>
              <Text style={styles.sectionTitle}>Quick Actions</Text>
              <View style={styles.quickActionsGrid}>
                <TouchableOpacity
                  style={[styles.actionCard, styles.primaryAction]}
                  onPress={handleReportHazard}
                  accessibilityLabel="Report a new hazard"
                  accessible
                  activeOpacity={0.8}
                >
                  <Ionicons name="camera" size={24} color="#fff" />
                  <Text style={styles.primaryActionText}>Report Hazard</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.actionCard, styles.secondaryAction]}
                  onPress={handleNearbyHazards}
                  accessibilityLabel="View nearby hazards"
                  accessible
                  activeOpacity={0.8}
                >
                  <Ionicons name="location" size={20} color="#ff6b35" style={{ marginRight: 8 }} />
                  <View>
                    <Text style={styles.actionTitle}>Nearby Hazards</Text>
                    <Text style={styles.actionSubtitle}>{17} active</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.actionCard, styles.secondaryAction]}
                  onPress={handleLatestAlerts}
                  accessibilityLabel="View latest alerts"
                  accessible
                  activeOpacity={0.8}
                >
                  <Ionicons name="alert-circle" size={20} color="#ff6b35" style={{ marginRight: 8 }} />
                  <View>
                    <Text style={styles.actionTitle}>Latest Alerts</Text>
                    <Text style={styles.actionSubtitle}>{activeWarnings} new</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.actionCard, styles.secondaryAction]}
                  onPress={handleMyReports}
                  accessibilityLabel="View my reports"
                  accessible
                  activeOpacity={0.8}
                >
                  <Ionicons name="document-text" size={20} color="#ff6b35" style={{ marginRight: 8 }} />
                  <View>
                    <Text style={styles.actionTitle}>My Reports</Text>
                    <Text style={styles.actionSubtitle}> </Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View>

          {/* Live Feed Community Reports */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Live Feed Community Reports</Text>
            
            <View style={styles.feedContainer}>
              <TouchableOpacity style={styles.feedCard}>
                <View style={styles.reporterAvatar}>
                  <Ionicons name="person" size={24} color="#ff6b35" />
                </View>
                <View style={styles.feedContent}>
                  <Text style={styles.feedTitle}>High Waves</Text>
                  <Text style={styles.feedSubtitle}>Coastal Flooding</Text>
                  <Text style={styles.feedTime}>20 mins ago</Text>
                </View>
                <View style={styles.feedMeta}>
                  <Text style={styles.feedDistance}>20 km away</Text>
                  <View style={styles.feedImage}>
                    <Ionicons name="image" size={16} color="#666" />
                  </View>
                </View>
              </TouchableOpacity>
            </View>
          </View>

          {/* Knowledge Hub */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Knowledge Hub</Text>
            
            <TouchableOpacity 
              style={styles.knowledgeCard}
              onPress={() => handleKnowledgeHub('What to do During a Cyclone')}
            >
              <View style={styles.knowledgeContent}>
                <View style={styles.knowledgeIcon}>
                  <Text style={styles.knowledgeEmoji}>🌪️</Text>
                </View>
                <View style={styles.knowledgeText}>
                  <Text style={styles.knowledgeTitle}>What to do During a Cyclone</Text>
                  <Text style={styles.knowledgeSubtitle}>Marine Life & Safety Guide</Text>
                </View>
                <View style={styles.knowledgeIllustration}>
                  <Text style={styles.knowledgeEmoji}>🚤</Text>
                </View>
              </View>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.knowledgeCard}
              onPress={() => handleKnowledgeHub('Managing Coastal Floods')}
            >
              <View style={styles.knowledgeContent}>
                <View style={styles.knowledgeIcon}>
                  <Text style={styles.knowledgeEmoji}>🌊</Text>
                </View>
                <View style={styles.knowledgeText}>
                  <Text style={styles.knowledgeTitle}>Managing Coastal Floods</Text>
                  <Text style={styles.knowledgeSubtitle}>Emergency Response Guide</Text>
                </View>
                <View style={styles.knowledgeIllustration}>
                  <Text style={styles.knowledgeEmoji}>🏠</Text>
                </View>
              </View>
            </TouchableOpacity>
          </View>

        </ScrollView>

    {/* ChatBot button */}
        <View style={styles.chatbotButton}>
          <Image source={require('@/assets/images/chatbot.jpg')} style={styles.chatbotImage} />
        </View>

        {/* Offline Status Bar */}
        <View style={styles.offlineBar}>
          <Text style={styles.offlineText}>
            Offline Mode: 2 reports unsynced. Syncing when online...
          </Text>
        </View>

      </SafeAreaView>
    );
  };
  const styles = StyleSheet.create({
    chatbotButton: {
      position: 'absolute',
      bottom: 80,
      right: 20,
      width: 60,
      height: 60,
      borderRadius: 30,
      backgroundColor: '#ff8901',
      justifyContent: 'center',
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.3,
      shadowRadius: 4,
      elevation: 5,
    },
    chatbotImage: {
      width: 69,
      height: 69,
      borderRadius: 40,

      }
      ,
    container: {
      flex: 1,
      backgroundColor: '#0d1117',
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 20,
      paddingVertical: 20,
      backgroundColor: '#0d1117',
    },
    headerLeft: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    logoContainer: {
      backgroundColor: '#ff6b35',
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 6,
      marginRight: 12,
    },
    logoText: {
      color: '#fff',
      fontSize: 14,
      fontWeight: '800',
      letterSpacing: 1,
      fontFamily: 'Poppins-Regular',
    },
    userName: {
      color: '#fff',
      fontSize: 20,
      fontWeight: '700',
      fontFamily: 'Poppins-Regular',
    },
    headerRight: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    notificationIcon: {
      marginLeft: 16,
      position: 'relative',
    },
    notificationDot: {
      position: 'absolute',
      top: 0,
      right: 0,
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: '#ff4757',
    },
    content: {
      flex: 1,
      paddingHorizontal: 20,
    },
    section: {
      marginBottom: 32,
    },
    sectionTitle: {
      color: '#fff',
      fontSize: 20,
      fontWeight: '700',
      marginBottom: 16,
      fontFamily: 'Poppins-Regular',
    },
    mapContainer: {
      borderRadius: 16,
      overflow: 'hidden',
    },
    mapContent: {
      height: 200,
      backgroundColor: '#152238',
      position: 'relative',
    },
    warningBanner: {
      position: 'absolute',
      top: 16,
      left: 16,
      right: 16,
      backgroundColor: '#ff6b35',
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderRadius: 8,
      flexDirection: 'row',
      alignItems: 'center',
      zIndex: 10,
    },
    warningText: {
      color: '#fff',
      fontSize: 13,
      fontWeight: '600',
      marginLeft: 6,
      fontFamily: 'Poppins-Regular',
    },
    mapArea: {
      flex: 1,
      position: 'relative',
    },
    hazardPoint: {
      position: 'absolute',
      width: 10,
      height: 10,
      borderRadius: 5,
      backgroundColor: '#ff4757',
      borderWidth: 2,
      borderColor: '#fff',
    },
    mapOptions: {
      position: 'absolute',
      top: 16,
      right: 16,
      backgroundColor: 'rgba(0,0,0,0.5)',
      padding: 8,
      borderRadius: 20,
    },
    quickActionsGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
    },
    actionCard: {
      backgroundColor: '#161b22',
      borderRadius: 12,
      padding: 20,
      marginBottom: 12,
    },
    primaryAction: {
      backgroundColor: '#ff6b35',
      width: '48%',
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'center',
    },
    primaryActionText: {
      color: '#fff',
      fontSize: 17,
      fontWeight: '700',
      marginLeft: 8,
      fontFamily: 'Poppins-Regular',
    },
    actionTitle: {
      color: '#fff',
      fontSize: 15,
      fontWeight: '600',
      marginBottom: 2,
      fontFamily: 'Poppins-Regular',
    },
    actionSubtitle: {
      color: '#999',
      fontSize: 13,
      fontWeight: '500',
      fontFamily: 'Poppins-Regular',
    },
    feedContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    feedCard: {
      backgroundColor: '#1c1f26',
      borderRadius: 16,
      padding: 16,
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
      marginRight: 12,
    },
    reporterAvatar: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: '#161b22',
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 12,
    },
    feedContent: {
      flex: 1,
    },
    feedTitle: {
      fontSize: 17,
      fontWeight: '700',
      color: '#fff',
      marginBottom: 2,
      fontFamily: 'Poppins-Regular',
    },
    feedSubtitle: {
      fontSize: 14,
      color: '#ddd',
      opacity: 0.85,
      marginBottom: 4,
      fontFamily: 'Poppins-Regular',
    },
    feedTime: {
      fontSize: 12,
      color: '#888',
      fontFamily: 'Poppins-Regular',
    },
    feedMeta: {
      alignItems: 'flex-end',
    },
    feedDistance: {
      fontSize: 12,
      color: '#888',
      marginBottom: 8,
      fontFamily: 'Poppins-Regular',
    },
    feedImage: {
      width: 32,
      height: 32,
      backgroundColor: '#2a2e36',
      borderRadius: 8,
      justifyContent: 'center',
      alignItems: 'center',
    },
    moreReports: {
      flexDirection: 'column',
      alignItems: 'center',
    },
    reportIndicator: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: '#555',
      marginVertical: 2,
    },
    knowledgeCard: {
      backgroundColor: '#1c1f26',
      borderRadius: 16,
      padding: 20,
      marginBottom: 12,
    },
    knowledgeContent: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    knowledgeIcon: {
      marginRight: 16,
    },
    knowledgeEmoji: {
      fontSize: 32,
      fontFamily: 'Poppins-Regular',
    },
    knowledgeText: {
      flex: 1,
    },
    knowledgeTitle: {
      fontSize: 17,
      fontWeight: '700',
      color: '#fff',
      marginBottom: 4,
      fontFamily: 'Poppins-Regular',
    },
    knowledgeSubtitle: {
      fontSize: 14,
      color: '#aaa',
      fontWeight: '500',
      fontFamily: 'Poppins-Regular',
    },
    knowledgeIllustration: {
      marginLeft: 16,
    },
    offlineBar: {
      backgroundColor: '#ff6b35',
      paddingHorizontal: 20,
      paddingVertical: 8,
    },
    offlineText: {
      color: '#fff',
      fontSize: 13,
      fontWeight: '600',
      textAlign: 'center',
      fontFamily: 'Poppins-Regular',
    },
    secondaryAction: {
      width: '48%',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-start',
    },
  });


  export default INCOIS_HOME_SCREEN;
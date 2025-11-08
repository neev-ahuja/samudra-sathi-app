import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from 'axios';
import * as Location from 'expo-location';
import React, { useEffect, useRef, useState } from 'react';
import { Alert, Dimensions, StyleSheet, TouchableOpacity, View } from 'react-native';
import MapView, { Marker, Region } from 'react-native-maps';

const { width, height } = Dimensions.get("window");

// const backendUrl = "http://192.168.2.231:8000/"
  const backendUrl = "https://nv13cb1d-8000.inc1.devtunnels.ms";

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


export default function MapScreen() {
  const mapRef = useRef<MapView>(null);
  
  const [userLocation, setUserLocation] = useState<Location.LocationObjectCoords | null>(null);
  const [hazards, setHazards] = useState<any[]>([]);

  // The initial region is now a constant
  const initialRegion: Region = {
    latitude: 14.0000,
    longitude: 76.0000,
    latitudeDelta: 15,
    longitudeDelta: 15,
  };

  useEffect(() => {
  const fetchHazards = async () => {
    try {
      const token = await AsyncStorage.getItem("accessToken");

      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      const incidentsResponse = await axios.get(
        backendUrl + "/api/reports/incidents/density/?in_bbox=68,8,97,37&zoom=5",
        { headers }
      );

      const incidentMarkers = incidentsResponse.data.features.map(
        (feature: any, index: number) => ({
          ...feature,
          id: `incident-${feature.geometry.coordinates[0]}-${feature.geometry.coordinates[1]}-${index}`,
          icon: "warning",
          color: "#ff4757",
        })
      );

      setHazards(incidentMarkers); // ✅ only incidents
    } catch (error: any) {
      console.error("Failed to fetch hazard data:", error.response?.data || error.message);
      Alert.alert("Error", "Failed to load hazard data.");
    }
  };

  fetchHazards();
}, []);


  useEffect(() => {
    const startLocationTracking = async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission to access location was denied');
        return;
      }
      
      const subscription = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          timeInterval: 5000,
          distanceInterval: 10,
        },
        (location) => {
          setUserLocation(location.coords);
        }
      );
 
      return () => {
        subscription.remove();
      };
    };
 
    startLocationTracking();
  }, []);

  useEffect( () => {
    if(!userLocation) return ;
    setHazards( [
  {
    id: "hazard-1",
    geometry: {
      coordinates: [userLocation.longitude + 0.05, userLocation.latitude + 0.03],
    },
    properties: {
      count: 5,
      report: "Flooded streets, unsafe for movement.",
    },
    icon: "alert-circle", // no-go zone
    color: "red",
  },
  {
    id: "hazard-2",
    geometry: {
      coordinates: [userLocation.longitude - 0.05, userLocation.latitude + 0.03],
    },
    properties: {
      count: 3,
      report: "Building collapse risk identified.",
    },
    icon: "warning", // verified high-risk
    color: "orange",
  },
  {
    id: "hazard-3",
    geometry: {
      coordinates: [userLocation.longitude + 0.03, userLocation.latitude - 0.05],
    },
    properties: {
      count: 10,
      report: "Shelter available with medical aid.",
    },
    icon: "home", // nearest shelter
    color: "green",
  },
  {
    id: "hazard-4",
    geometry: {
      coordinates: [userLocation.longitude - 0.03, userLocation.latitude - 0.05],
    },
    properties: {
      count: 7,
      report: "Relief camp providing food & water.",
    },
    icon: "people", // relief camp
    color: "blue",
  },
]);
  }, [userLocation]);
  
  const handleCurrentLocationPress = () => {
    if (userLocation) {
      const newRegion = {
        latitude: userLocation.latitude,
        longitude: userLocation.longitude,
        latitudeDelta: 0.2,
        longitudeDelta: 0.2,
      };
      mapRef.current?.animateToRegion(newRegion, 1000);
    }
  };

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={initialRegion}
      >
        {userLocation && (
          <Marker
            key="user-location-marker"
            coordinate={{ latitude: userLocation.latitude, longitude: userLocation.longitude }}
            title="You are here"
          >
            <Ionicons name="person-circle" size={36} color="#ff6b35" />
          </Marker>
        )}

        {hazards.map((hazard) => (
          <Marker
            key={hazard.id}
            coordinate={{ latitude: hazard.geometry.coordinates[1], longitude: hazard.geometry.coordinates[0] }}
            title={`Count: ${hazard.properties.count}`}
            description={hazard.properties.report || "No description"}
          >
            <Ionicons name={hazard.icon as any} size={28} color={hazard.color} />
          </Marker>
        ))}
      </MapView>

      <TouchableOpacity style={styles.locateButton} onPress={handleCurrentLocationPress}>
        <Ionicons name="locate" size={24} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0d1117',
  },
  map: {
    width,
    height,
  },
  locateButton: {
    position: "absolute",
    bottom: 30,
    right: 20,
    backgroundColor: "#161b22",
    padding: 14,
    borderRadius: 50,
    elevation: 6,
    borderWidth: 1,
    borderColor: '#232c3d',
  },
});
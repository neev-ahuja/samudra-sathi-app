import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from 'axios';
import * as Location from 'expo-location';
import { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Modal,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { Region } from "react-native-maps";
const hazardOptions = [
  { label: "Tsunami", value: "TSUNAMI", icon: "water" },
  { label: "Flood", value: "FLOOD", icon: "rainy" },
  { label: "Flash Flood", value: "FLASH_FLOOD", icon: "rainy" },
  { label: "High Waves", value: "HIGH_WAVES", icon: "water" },
  { label: "Storm Surge", value: "STORM_SURGE", icon: "cloudy" },
  { label: "Waterspout", value: "WATER_SPOUT", icon: "cloudy" },
  { label: "Dam Burst", value: "DAM_BURST", icon: "alert-circle" },
  { label: "River Overflow", value: "RIVER_OVERFLOW", icon: "rainy" },
  { label: "Coastal Erosion", value: "COASTAL_EROSION", icon: "earth" },
  { label: "King Tide", value: "KING_TIDE", icon: "water" },
  { label: "Seiche", value: "SEICHE", icon: "water" },
  { label: "Cyclone", value: "CYCLONE", icon: "thunderstorm" },
  { label: "Earthquake", value: "EARTHQUAKE", icon: "pulse" },
  { label: "Wildfire", value: "WILDFIRE", icon: "flame" },
  { label: "Landslide", value: "LANDSLIDE", icon: "trail-sign" },
  { label: "Unknown", value: "UNKNOWN", icon: "help-circle" },
];


  const backendUrl = "https://nv13cb1d-8000.inc1.devtunnels.ms/";

const ReportSlide = () => {
  const [hazardType, setHazardType] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("Fetching current location...");
  const [modalVisible, setModalVisible] = useState(false);

  
    const [userLocation, setUserLocation] = useState<Region>({
        latitude: 17.4339, // Default to Hyderabad
        longitude: 78.3845,
        latitudeDelta: 1,
        longitudeDelta: 1,
      });
  
    const [isMockLocation, setIsMockLocation] = useState(false);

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
                setLocation(latitude + " " + longitude);
    }
            );
      
            return () => {
              subscription.remove();
              console.log('Location tracking stopped');
            };
          };
      
          startLocationTracking();
        }, []);

  
const handleSubmit = async () => {
  try {
    const token = await AsyncStorage.getItem("accessToken");

    if (!token) {
      alert("You must be logged in to submit a report.");
      return;
    }

    const response = await axios.post(
      backendUrl + "api/reports/incidents/",
      {
        report: description,
        location: {
          lat: userLocation?.latitude,
          lng: userLocation?.longitude,
        },
        source: "MOBILE_APP",
        hazard_type: hazardType,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`, // ✅ auth header
        },
      }
    );

    alert(
      "Report submitted successfully:\n" +
        JSON.stringify(response.data, null, 2)
    );

    // Optional: reset fields after success
    setDescription("");
    setHazardType("");

  } catch (err: any) {
    if (err.response) {
      console.error("Server error:", err.response.data);
      alert(
        "Failed to submit:\n" +
          JSON.stringify(err.response.data, null, 2)
      );
    } else {
      console.error("Network/other error:", err.message);
      alert("Error: " + err.message);
    }
  }
};

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <ThemedText style={styles.title}>Report a Hazard</ThemedText>

        {/* Hazard Type Dropdown */}
        <ThemedText style={styles.label}>Hazard Type</ThemedText>
        <TouchableOpacity
          style={styles.dropdown}
          onPress={() => setModalVisible(true)}
        >
          <Ionicons
            size={20}
            color="#fff"
            style={{ marginRight: 8 }}
          />
          <ThemedText style={styles.dropdownText}>
            {hazardType || "Select Hazard Type"}
          </ThemedText>
          <Ionicons name="chevron-down" size={18} color="#fff" />
        </TouchableOpacity>

        {/* Hazard Modal */}
        <Modal visible={modalVisible} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={styles.modalBox}>
              <FlatList
                data={hazardOptions}
                keyExtractor={(item) => item.value}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    style={styles.option}
                    onPress={() => {
                      setHazardType(item.value);
                      setModalVisible(false);
                    }}
                  >
                    <Ionicons
                      name={item.icon as any}
                      size={20}
                      color="#ff6b35"
                      style={{ marginRight: 10 }}
                    />
                    <ThemedText style={styles.optionText}>{item.label}</ThemedText>
                  </TouchableOpacity>
                )}
              />
            </View>
          </View>
        </Modal>

        {/* Location (autopicked) */}
        <ThemedText style={styles.label}>Location</ThemedText>
        <View style={styles.locationBox}>
          <Ionicons name="location" size={18} color="#ff6b35" />
          <ThemedText style={styles.locationText}>{location}</ThemedText>
        </View>

        {/* Description Input */}
        <ThemedText style={styles.label}>Description</ThemedText>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Describe the situation..."
          placeholderTextColor="#999"
          multiline
          numberOfLines={4}
          value={description}
          onChangeText={setDescription}
        />

        {/* Upload Photo (Camera) */}
        <TouchableOpacity style={styles.uploadBtn}>
          <Ionicons name="camera" size={20} color="#fff" />
          <ThemedText style={styles.uploadText}>Open Camera</ThemedText>
        </TouchableOpacity>

        {/* Submit */}
        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
          <Ionicons name="send" size={20} color="#fff" />
          <ThemedText style={styles.submitText}>Submit Report</ThemedText>
        </TouchableOpacity>
      </ScrollView>
    </ThemedView>
  );
};
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0d1117" },
  scroll: { flexGrow: 1, padding: 20 },
  
  title: { 
    fontSize: 24, 
    fontFamily: "Poppins-Bold",
    color: "#fff", 
    marginBottom: 24,
    letterSpacing: 0.5,
  },
  
  label: { 
    fontSize: 15, 
    fontFamily: "Poppins-SemiBold",
    color: "#ddd", 
    marginBottom: 8, 
    marginTop: 16 
  },
  
  dropdown: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#161b22",
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 12,
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#2a2e36",
  },
  dropdownText: { 
    color: "#fff", 
    fontSize: 15, 
    flex: 1,
    fontFamily: "Poppins-Regular",
  },
  
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: { 
    backgroundColor: "#161b22", 
    borderRadius: 14, 
    width: "80%", 
    paddingVertical: 8 
  },
  option: { 
    flexDirection: "row", 
    alignItems: "center", 
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#222831",
  },
  optionText: { 
    color: "#fff", 
    fontSize: 15,
    fontFamily: "Poppins-Regular",
  },
  
  locationBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#161b22",
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#2a2e36",
  },
  locationText: { 
    color: "#fff", 
    fontSize: 15, 
    marginLeft: 8,
    fontFamily: "Poppins-Regular",
  },
  
  input: {
    backgroundColor: "#161b22",
    borderRadius: 12,
    padding: 14,
    color: "#fff",
    fontSize: 15,
    borderWidth: 1,
    borderColor: "#2a2e36",
    fontFamily: "Poppins-Regular",
  },
  textArea: { height: 110, textAlignVertical: "top" },
  
  uploadBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#161b22",
    padding: 16,
    borderRadius: 12,
    marginTop: 20,
    borderWidth: 1,
    borderColor: "#2a2e36",
  },
  uploadText: { 
    color: "#fff", 
    fontSize: 15, 
    marginLeft: 10,
    fontFamily: "Poppins-Regular",
  },
  
  submitBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ff6b35",
    padding: 18,
    borderRadius: 14,
    marginTop: 28,
    justifyContent: "center",
    shadowColor: "#ff6b35",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.4,
    shadowRadius: 5,
    elevation: 6,
  },
  submitText: { 
    color: "#fff", 
    fontSize: 16, 
    fontFamily: "Poppins-SemiBold",
    marginLeft: 10,
    letterSpacing: 0.3,
  },
});

export default ReportSlide;

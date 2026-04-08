import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function ProfileScreen() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => setDarkMode(!darkMode);

  // Dynamic styles based on theme
  const bgColor = darkMode ? '#121212' : '#f9f9f9';
  const cardColor = darkMode ? '#1e1e1e' : '#fff';
  const textColor = darkMode ? '#f5f5f5' : '#222';
  const subTextColor = darkMode ? '#bbb' : '#555';
  const borderColor = darkMode ? '#333' : '#e5e5e5';

  return (
    <ScrollView style={[styles.container, { backgroundColor: bgColor }]}>
      {/* Profile Section */}
      <View style={[styles.profileContainer, { backgroundColor: cardColor, borderColor }]}>
        <Image
          source={{ uri: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png' }}
          style={styles.avatar}
        />
        <View style={styles.userInfo}>
          <Text style={[styles.userName, { color: textColor }]}>Avik Roy</Text>
          <Text style={[styles.userEmail, { color: subTextColor }]}>avik@gmail.com</Text>
        </View>
      </View>

      {/* Settings Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: textColor }]}>Settings</Text>

        <TouchableOpacity style={[styles.option, { backgroundColor: cardColor, borderColor }]} onPress={toggleTheme}>
          <MaterialCommunityIcons name="theme-light-dark" size={24} color={textColor} />
          <Text style={[styles.optionText, { color: textColor }]}>
            Theme: {darkMode ? 'Dark' : 'Light'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.option, { backgroundColor: cardColor, borderColor }]}>
          <MaterialCommunityIcons name="bell-outline" size={24} color={textColor} />
          <Text style={[styles.optionText, { color: textColor }]}>Notifications</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.option, { backgroundColor: cardColor, borderColor }]}>
          <MaterialCommunityIcons name="translate" size={24} color={textColor} />
          <Text style={[styles.optionText, { color: textColor }]}>Language</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.option, { backgroundColor: cardColor, borderColor }]}>
          <MaterialCommunityIcons name="lock-outline" size={24} color={textColor} />
          <Text style={[styles.optionText, { color: textColor }]}>Privacy & Security</Text>
        </TouchableOpacity>
      </View>

      {/* Logout */}
      <TouchableOpacity style={[styles.option, { marginTop: 20, backgroundColor: cardColor, borderColor }]}>
        <MaterialCommunityIcons name="logout" size={24} color="#d9534f" />
        <Text style={[styles.optionText, { color: '#d9534f' }]}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 30,
    flex: 1,
    padding: 16,
  },
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 12,
  },
  userInfo: {
    flexDirection: 'column',
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  userEmail: {
    fontSize: 14,
  },
  section: {
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
  },
  optionText: {
    fontSize: 16,
    marginLeft: 12,
  },
});

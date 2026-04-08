import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const sportsCategories = [
  { name: 'Football', icon: 'soccer' },
  { name: 'Cricket', icon: 'cricket' },
  { name: 'Basketball', icon: 'basketball' },
  { name: 'Tennis', icon: 'tennis' },
  { name: 'Baseball', icon: 'baseball' },
  { name: 'Hockey', icon: 'hockey-sticks' },
  { name: 'Rugby', icon: 'rugby' },
  { name: 'Volleyball', icon: 'volleyball' },
  { name: 'Badminton', icon: 'badminton' },
  { name: 'Golf', icon: 'golf' },

  // ✅ Fixed with valid MCI icons
  { name: 'Table Tennis', icon: 'table-tennis' },  // instead of ping-pong
  { name: 'Athletics', icon: 'run' },              // instead of running
  { name: 'Boxing', icon: 'boxing-glove' },
  { name: 'MMA', icon: 'karate' },                 // no mma, karate works
  { name: 'Swimming', icon: 'pool' },              // instead of swimmer
  { name: 'Esports', icon: 'gamepad-variant' },
  { name: 'Cycling', icon: 'bike' },
  { name: 'Wrestling', icon: 'arm-flex' },         // no wrestling, use flex arm
  { name: 'Gymnastics', icon: 'human-handsup' },   // no gymnastics, use hands-up
  { name: 'Skiing', icon: 'ski' },
  { name: 'Surfing', icon: 'wave' },               // no surf, use wave
  { name: 'Skating', icon: 'roller-skate' },
]as const;

export default function SportsScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Sports</Text>
      <View style={styles.grid}>
        {sportsCategories.map((sport, index) => (
          <TouchableOpacity 
            key={index} 
            style={styles.card} 
            onPress={() => console.log(`Open ${sport.name}`)}
          >
            <MaterialCommunityIcons name={sport.icon} size={40} color="#333" />
            <Text style={styles.cardText}>{sport.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop : 30,
    padding: 16,
    backgroundColor: '#f9f9f9', // Light background
  },
  header: {
    fontSize: 26,
    fontWeight: '700',
    color: '#222', // Dark text
    marginBottom: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    height: 120,
    backgroundColor: '#fff', // White cards
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e5e5e5', // Subtle border for minimalism
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  cardText: {
    color: '#333',
    fontSize: 16,
    marginTop: 8,
    fontWeight: '600',
  },
});

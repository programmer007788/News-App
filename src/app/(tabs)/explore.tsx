import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

const categories = [
  { name: 'Top Stories', color: '#6c8dbf' },       // Muted blue
  { name: 'Technology', color: '#d97a6b' },       // Soft coral
  { name: 'Business', color: '#6bbf72' },         // Muted green
  { name: 'Entertainment', color: '#d77fa3' },    // Soft pink
  { name: 'Sports', color: '#d9a15d' },           // Muted orange
  { name: 'Science', color: '#9a7fd1' },          // Soft purple
  { name: 'Health', color: '#5cbfc0' },           // Muted teal
  { name: 'World', color: '#d9825d' },            // Warm muted orange-red
  
  { name: 'Politics', color: '#bf6c7a' },         // Muted rose
  { name: 'Travel', color: '#7fbf9a' },           // Soft mint green
  { name: 'Environment', color: '#88b76b' },      // Muted earthy green
  { name: 'Education', color: '#7fa3d7' },        // Soft periwinkle
  { name: 'Culture', color: '#c98fd1' },          // Muted lavender
  { name: 'Crime', color: '#bf6b6b' },            // Soft brick red
  { name: 'Lifestyle', color: '#d1a77f' },        // Muted sand
  { name: 'Opinion', color: '#a7bf6c' },          // Muted olive-green
  { name: 'Weather', color: '#6bbfb7' },          // Soft aqua
  { name: 'Local', color: '#bfa76c' },            // Warm muted mustard
];

export default function ExplorePage() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Explore</Text>
      <View style={styles.grid}>
        {categories.map((cat, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.card, { backgroundColor: cat.color }]}
            onPress={() => console.log(`Open ${cat.name}`)}
          >
            <Text style={styles.cardText}>{cat.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingTop : 30,
  },
  header: {
    
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#222',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    height: 100,
    borderRadius: 12,
    marginBottom: 12,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
  },
  cardText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

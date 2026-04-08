import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const followedTopics = [
  { id: '1', type: 'Topic', name: 'Technology' },
  { id: '2', type: 'Author', name: 'Journalist Name' },
  { id: '3', type: 'Source', name: 'BBC News' },
];

export default function FollowingScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Following</Text>

      <Text style={styles.sectionTitle}>Topics & Sources</Text>
      {followedTopics.length === 0 ? (
        <Text style={styles.empty}>You are not following any topics yet.</Text>
      ) : (
        <FlatList
          data={followedTopics}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.item}>
              <MaterialCommunityIcons 
                name={item.type === 'Topic' ? "tag-outline" : item.type === 'Author' ? "account-outline" : "rss"} 
                size={28} 
                color="#333" 
              />
              <View style={styles.info}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.type}>{item.type}</Text>
              </View>
              <MaterialCommunityIcons name="chevron-right" size={24} color="#999" />
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop : 30,
    flex: 1,
    backgroundColor: '#f9f9f9',
    padding: 16,
  },
  header: {
    fontSize: 24,
    fontWeight: '700',
    color: '#222',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#222',
    marginBottom: 8,
    marginTop: 8,
  },
  empty: {
    color: '#666',
    fontSize: 14,
    marginBottom: 12,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  name: {
    color: '#222',
    fontSize: 16,
    fontWeight: '600',
  },
  type: {
    color: '#777',
    fontSize: 14,
  },
});

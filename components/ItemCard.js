import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS } from '../styles/theme';

export default function ItemCard({ item, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.row}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={[styles.tag, item.type === 'Lost' ? styles.lost : styles.found]}>{item.type}</Text>
      </View>
      <Text style={styles.meta}>{item.category}  •  {item.location}</Text>
      <Text style={styles.description} numberOfLines={2}>{item.description}</Text>
      <Text style={styles.status}>Status: {item.status}</Text>
    </TouchableOpacity>
  );
}
const styles = StyleSheet.create({
  card: { backgroundColor: COLORS.white, padding: 16, borderRadius: 14, marginBottom: 12, borderWidth: 1, borderColor: COLORS.border },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { color: COLORS.navy, fontSize: 16, fontWeight: '700', flex: 1 },
  tag: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20, overflow: 'hidden', fontSize: 12, fontWeight: '700' },
  lost: { backgroundColor: '#FEE4E2', color: '#B42318' },
  found: { backgroundColor: '#D1FADF', color: '#027A48' },
  meta: { color: COLORS.muted, marginTop: 8, fontSize: 12 },
  description: { color: COLORS.text, marginTop: 8, lineHeight: 19 },
  status: { color: COLORS.primary, marginTop: 10, fontSize: 12, fontWeight: '600' },
});

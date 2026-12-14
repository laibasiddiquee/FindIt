import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import ItemCard from '../components/ItemCard';
import { COLORS } from '../styles/theme';

export default function MyReportsScreen({ items, onBack }) {
  return <ScrollView contentContainerStyle={s.container}><TouchableOpacity onPress={onBack}><Text style={s.back}>‹  Back</Text></TouchableOpacity><Text style={s.heading}>My reports</Text>
    {items.length ? items.map(item=><ItemCard key={item.id} item={item} onPress={()=>{}} />) : <Text style={s.empty}>You have not submitted any reports yet.</Text>}
  </ScrollView>;
}
const s=StyleSheet.create({container:{padding:20},back:{color:COLORS.primary,fontWeight:'700',marginBottom:20},heading:{fontSize:26,fontWeight:'800',color:COLORS.navy,marginBottom:18},empty:{color:COLORS.muted,marginTop:30,textAlign:'center'}});

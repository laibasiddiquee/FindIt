import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { COLORS } from '../styles/theme';

export default function ItemDetailsScreen({ item, onBack }) {
  if (!item) return null;
  return <ScrollView contentContainerStyle={s.container}><TouchableOpacity onPress={onBack}><Text style={s.back}>‹  Back to home</Text></TouchableOpacity>
    <Text style={s.type}>{item.type} ITEM</Text><Text style={s.title}>{item.title}</Text><Text style={s.status}>Status: {item.status}</Text>
    <View style={s.card}><Text style={s.label}>Category</Text><Text style={s.value}>{item.category}</Text><Text style={s.label}>Location</Text><Text style={s.value}>{item.location}</Text><Text style={s.label}>Date</Text><Text style={s.value}>{item.date}</Text><Text style={s.label}>Description</Text><Text style={s.value}>{item.description || 'No description provided.'}</Text></View>
    <TouchableOpacity style={s.button} onPress={()=>Alert.alert('Demo action','In the full version, this will start the claim/contact process.')}><Text style={s.buttonText}>Contact / Claim item</Text></TouchableOpacity>
  </ScrollView>;
}
const s=StyleSheet.create({container:{padding:22},back:{color:COLORS.primary,fontWeight:'700',marginBottom:25},type:{color:COLORS.primary,fontWeight:'800',fontSize:12},title:{fontSize:29,fontWeight:'800',color:COLORS.navy,marginTop:8},status:{color:COLORS.muted,marginTop:8},card:{backgroundColor:COLORS.white,borderRadius:14,padding:18,marginTop:25,borderWidth:1,borderColor:COLORS.border},label:{color:COLORS.muted,fontSize:12,marginTop:12},value:{color:COLORS.text,fontSize:16,marginTop:4},button:{backgroundColor:COLORS.primary,padding:16,borderRadius:12,alignItems:'center',marginTop:20},buttonText:{color:COLORS.white,fontWeight:'700'}});

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS } from '../styles/theme';

export default function ProfileScreen({ user, onBack, onLogout }) {
  return <View style={s.container}><TouchableOpacity onPress={onBack}><Text style={s.back}>‹  Back</Text></TouchableOpacity><Text style={s.heading}>My profile</Text>
    <View style={s.avatar}><Text style={s.avatarText}>LS</Text></View><Text style={s.name}>Laiba Siddiquee</Text><Text style={s.email}>{user?.email || 'Student account'}</Text>
    <View style={s.card}><Text style={s.label}>Roll number</Text><Text style={s.value}>BSEF24A036</Text><Text style={s.label}>Section</Text><Text style={s.value}>Afternoon</Text></View>
    <TouchableOpacity style={s.button} onPress={onLogout}><Text style={s.buttonText}>Logout</Text></TouchableOpacity>
  </View>;
}
const s=StyleSheet.create({container:{flex:1,padding:22},back:{color:COLORS.primary,fontWeight:'700',marginBottom:25},heading:{fontSize:26,fontWeight:'800',color:COLORS.navy},avatar:{width:82,height:82,borderRadius:41,backgroundColor:COLORS.lightBlue,alignItems:'center',justifyContent:'center',alignSelf:'center',marginTop:30},avatarText:{color:COLORS.primary,fontSize:25,fontWeight:'800'},name:{textAlign:'center',fontSize:20,fontWeight:'700',color:COLORS.navy,marginTop:12},email:{textAlign:'center',color:COLORS.muted,marginTop:4},card:{backgroundColor:COLORS.white,borderWidth:1,borderColor:COLORS.border,borderRadius:14,padding:18,marginTop:28},label:{color:COLORS.muted,fontSize:12,marginTop:8},value:{color:COLORS.text,fontSize:16,fontWeight:'600',marginTop:3},button:{backgroundColor:'#FEE4E2',padding:15,borderRadius:12,alignItems:'center',marginTop:25},buttonText:{color:COLORS.danger,fontWeight:'700'}});

import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { COLORS } from '../styles/theme';

export default function LoginScreen({ onLogin, onSignup }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const submit = () => email.trim() && password ? onLogin(email.trim()) : Alert.alert('Missing details', 'Please enter email and password.');
  return <View style={s.container}>
    <Text style={s.logo}>FindIt</Text><Text style={s.subtitle}>Find what matters. Return what belongs.</Text>
    <Text style={s.heading}>Welcome back</Text>
    <TextInput style={s.input} placeholder="Email address" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
    <TextInput style={s.input} placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />
    <TouchableOpacity style={s.button} onPress={submit}><Text style={s.buttonText}>Login</Text></TouchableOpacity>
    <TouchableOpacity onPress={onSignup}><Text style={s.link}>Create a new account</Text></TouchableOpacity>
    <Text style={s.note}>Demo prototype: any email and password will work.</Text>
  </View>;
}
const s = StyleSheet.create({
  container:{flex:1,justifyContent:'center',padding:26}, logo:{fontSize:38,fontWeight:'800',color:COLORS.primary}, subtitle:{color:COLORS.muted,marginTop:4,marginBottom:44}, heading:{fontSize:24,fontWeight:'700',color:COLORS.navy,marginBottom:18}, input:{backgroundColor:COLORS.white,borderWidth:1,borderColor:COLORS.border,borderRadius:12,padding:15,marginBottom:13}, button:{backgroundColor:COLORS.primary,padding:16,borderRadius:12,alignItems:'center',marginTop:5}, buttonText:{color:COLORS.white,fontWeight:'700',fontSize:16}, link:{color:COLORS.primary,textAlign:'center',marginTop:22,fontWeight:'600'}, note:{color:COLORS.muted,textAlign:'center',fontSize:11,marginTop:30}
});

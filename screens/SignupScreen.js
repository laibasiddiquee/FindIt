import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { COLORS } from '../styles/theme';

export default function SignupScreen({ onSignup, onBack }) {
  const [name, setName] = useState(''); const [email, setEmail] = useState(''); const [password, setPassword] = useState('');
  const submit = () => {
    if (!name.trim() || !email.trim() || !password) return Alert.alert('Missing details', 'Please complete all fields.');
    onSignup(email.trim());
  };
  return <View style={s.container}>
    <Text style={s.heading}>Create account</Text><Text style={s.subtitle}>Join your campus lost and found community.</Text>
    <TextInput style={s.input} placeholder="Full name" value={name} onChangeText={setName} />
    <TextInput style={s.input} placeholder="Email address" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
    <TextInput style={s.input} placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />
    <TouchableOpacity style={s.button} onPress={submit}><Text style={s.buttonText}>Sign up</Text></TouchableOpacity>
    <TouchableOpacity onPress={onBack}><Text style={s.link}>Back to login</Text></TouchableOpacity>
  </View>;
}
const s = StyleSheet.create({container:{flex:1,justifyContent:'center',padding:26},heading:{fontSize:28,fontWeight:'800',color:COLORS.navy},subtitle:{color:COLORS.muted,marginTop:8,marginBottom:28},input:{backgroundColor:COLORS.white,borderWidth:1,borderColor:COLORS.border,borderRadius:12,padding:15,marginBottom:13},button:{backgroundColor:COLORS.primary,padding:16,borderRadius:12,alignItems:'center'},buttonText:{color:COLORS.white,fontWeight:'700'},link:{color:COLORS.primary,textAlign:'center',marginTop:22,fontWeight:'600'}});

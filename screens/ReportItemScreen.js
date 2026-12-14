import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import { COLORS } from '../styles/theme';

export default function ReportItemScreen({ onSubmit, onBack }) {
  const [type,setType]=useState('Lost'); const [title,setTitle]=useState(''); const [category,setCategory]=useState(''); const [location,setLocation]=useState(''); const [date,setDate]=useState(''); const [description,setDescription]=useState('');
  const submit=()=>{if(!title.trim()||!category.trim()||!location.trim()) return Alert.alert('Required fields','Enter item name, category and location.'); onSubmit({type,title,category,location,date:date||'Not specified',description});};
  return <ScrollView contentContainerStyle={s.container}>
    <TouchableOpacity onPress={onBack}><Text style={s.back}>‹  Back</Text></TouchableOpacity><Text style={s.heading}>Report an item</Text>
    <Text style={s.label}>Report type</Text><View style={s.row}>{['Lost','Found'].map(v=><TouchableOpacity key={v} onPress={()=>setType(v)} style={[s.choice,type===v&&s.selected]}><Text style={[s.choiceText,type===v&&s.selectedText]}>{v}</Text></TouchableOpacity>)}</View>
    <TextInput style={s.input} placeholder="Item name *" value={title} onChangeText={setTitle}/><TextInput style={s.input} placeholder="Category * (e.g. Electronics)" value={category} onChangeText={setCategory}/><TextInput style={s.input} placeholder="Location *" value={location} onChangeText={setLocation}/><TextInput style={s.input} placeholder="Date (optional)" value={date} onChangeText={setDate}/><TextInput style={[s.input,s.multiline]} placeholder="Description" multiline value={description} onChangeText={setDescription}/>
    <TouchableOpacity style={s.button} onPress={submit}><Text style={s.buttonText}>Submit report</Text></TouchableOpacity>
  </ScrollView>;
}
const s=StyleSheet.create({container:{padding:22},back:{color:COLORS.primary,fontWeight:'700',marginBottom:22},heading:{fontSize:26,fontWeight:'800',color:COLORS.navy,marginBottom:22},label:{color:COLORS.text,fontWeight:'700',marginBottom:9},row:{flexDirection:'row',marginBottom:16},choice:{padding:12,paddingHorizontal:24,borderRadius:10,backgroundColor:COLORS.white,marginRight:10},selected:{backgroundColor:COLORS.primary},choiceText:{color:COLORS.text,fontWeight:'600'},selectedText:{color:COLORS.white},input:{backgroundColor:COLORS.white,borderWidth:1,borderColor:COLORS.border,borderRadius:11,padding:14,marginBottom:12},multiline:{height:105,textAlignVertical:'top'},button:{backgroundColor:COLORS.primary,padding:16,borderRadius:12,alignItems:'center',marginTop:5},buttonText:{color:COLORS.white,fontWeight:'700'}});

import React, { useMemo, useState } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import ItemCard from '../components/ItemCard';
import { COLORS } from '../styles/theme';

export default function HomeScreen({ items, onOpenItem, onReport, onMyReports, onProfile }) {
  const [query, setQuery] = useState(''); const [filter, setFilter] = useState('All');
  const filtered = useMemo(() => items.filter((item) => (filter === 'All' || item.type === filter) && `${item.title} ${item.category} ${item.location}`.toLowerCase().includes(query.toLowerCase())), [items, query, filter]);
  return <ScrollView style={s.page} contentContainerStyle={s.content}>
    <View style={s.top}><View><Text style={s.brand}>FindIt</Text><Text style={s.welcome}>Campus Lost & Found</Text></View><TouchableOpacity onPress={onProfile}><Text style={s.profile}>Profile</Text></TouchableOpacity></View>
    <Text style={s.heading}>Find lost items</Text><TextInput style={s.search} placeholder="Search item, category or location..." value={query} onChangeText={setQuery} />
    <View style={s.filters}>{['All','Lost','Found'].map((v)=><TouchableOpacity key={v} onPress={()=>setFilter(v)} style={[s.filter,filter===v&&s.active]}><Text style={[s.filterText,filter===v&&s.activeText]}>{v}</Text></TouchableOpacity>)}</View>
    <TouchableOpacity style={s.report} onPress={onReport}><Text style={s.reportText}>+  Report a lost or found item</Text></TouchableOpacity>
    <View style={s.sectionRow}><Text style={s.section}>Recent reports</Text><TouchableOpacity onPress={onMyReports}><Text style={s.link}>My reports</Text></TouchableOpacity></View>
    {filtered.length ? filtered.map(item=><ItemCard key={item.id} item={item} onPress={()=>onOpenItem(item)} />) : <Text style={s.empty}>No items found. Try another search.</Text>}
  </ScrollView>;
}
const s=StyleSheet.create({page:{flex:1},content:{padding:20},top:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginBottom:28},brand:{fontSize:25,fontWeight:'800',color:COLORS.primary},welcome:{color:COLORS.muted,fontSize:12},profile:{color:COLORS.primary,fontWeight:'700'},heading:{fontSize:23,fontWeight:'800',color:COLORS.navy,marginBottom:12},search:{backgroundColor:COLORS.white,borderColor:COLORS.border,borderWidth:1,borderRadius:12,padding:14},filters:{flexDirection:'row',marginVertical:14},filter:{paddingVertical:8,paddingHorizontal:17,borderRadius:20,backgroundColor:COLORS.white,marginRight:8},active:{backgroundColor:COLORS.primary},filterText:{color:COLORS.muted,fontWeight:'600'},activeText:{color:COLORS.white},report:{backgroundColor:COLORS.lightBlue,padding:15,borderRadius:12,alignItems:'center',marginBottom:22},reportText:{color:COLORS.primary,fontWeight:'700'},sectionRow:{flexDirection:'row',justifyContent:'space-between',marginBottom:12},section:{fontSize:18,fontWeight:'700',color:COLORS.navy},link:{color:COLORS.primary,fontWeight:'600'},empty:{color:COLORS.muted,textAlign:'center',marginTop:30}});

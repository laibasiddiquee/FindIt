import React, { useState } from 'react';
import { SafeAreaView, StatusBar } from 'react-native';
import LoginScreen from './screens/LoginScreen';
import SignupScreen from './screens/SignupScreen';
import HomeScreen from './screens/HomeScreen';
import ReportItemScreen from './screens/ReportItemScreen';
import ItemDetailsScreen from './screens/ItemDetailsScreen';
import MyReportsScreen from './screens/MyReportsScreen';
import ProfileScreen from './screens/ProfileScreen';
import { SAMPLE_ITEMS } from './data/items';
import { COLORS } from './styles/theme';

export default function App() {
  const [screen, setScreen] = useState('Login');
  const [user, setUser] = useState(null);
  const [items, setItems] = useState(SAMPLE_ITEMS);
  const [selectedItem, setSelectedItem] = useState(null);

  const login = (email) => {
    setUser({ name: email.split('@')[0] || 'Laiba', email });
    setScreen('Home');
  };
  const addItem = (item) => {
    const newItem = { ...item, id: String(Date.now()), status: 'Open', owner: user?.name || 'You' };
    setItems((current) => [newItem, ...current]);
    setScreen('Home');
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.background }}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      {screen === 'Login' && <LoginScreen onLogin={login} onSignup={() => setScreen('Signup')} />}
      {screen === 'Signup' && <SignupScreen onSignup={login} onBack={() => setScreen('Login')} />}
      {screen === 'Home' && <HomeScreen items={items} onOpenItem={(item) => { setSelectedItem(item); setScreen('Details'); }} onReport={() => setScreen('Report')} onMyReports={() => setScreen('MyReports')} onProfile={() => setScreen('Profile')} />}
      {screen === 'Report' && <ReportItemScreen onSubmit={addItem} onBack={() => setScreen('Home')} />}
      {screen === 'Details' && <ItemDetailsScreen item={selectedItem} onBack={() => setScreen('Home')} />}
      {screen === 'MyReports' && <MyReportsScreen items={items.filter((item) => item.owner === user?.name || item.owner === 'You')} onBack={() => setScreen('Home')} />}
      {screen === 'Profile' && <ProfileScreen user={user} onBack={() => setScreen('Home')} onLogout={() => { setUser(null); setScreen('Login'); }} />}
    </SafeAreaView>
  );
}

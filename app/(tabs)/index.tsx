import React from 'react';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import ListDemo from '../../src/screens/listdemo';

export default function TabHome() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }} edges={['top','left','right']}>
        <ListDemo />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

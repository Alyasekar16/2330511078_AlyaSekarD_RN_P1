import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';

function Card({ label }) {
  return (
    <View style={s.card}>
      <Text style={s.cardText}>{label}</Text>
    </View>
  );
}

export default function FlexDemo() {
  useEffect(() => {
    console.log('Komponen mount sekali');
    return () => console.log('Cleanup saat unmount');
  }, []);

  return (
    <View style={s.wrap}>
      <Card label="Card 1" />
      <Card label="Card 2" />
      <Card label="Card 3" />
      <Card label="Card 4" />
      <Card label="Card 5" />
    </View>
  );
}

const s = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  card: {
    flexBasis: '30%',
    backgroundColor: '#111f38ff',
    padding: 16,
    alignItems: 'center',
    borderRadius: 8,
  },
  cardText: {
    fontWeight: '500',
    color: 'white',
  },
});

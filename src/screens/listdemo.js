import { FlatList, StyleSheet, Text, View } from 'react-native';

const data = [
  { id: '1', name: 'Andi' },
  { id: '2', name: 'Budi' },
  { id: '3', name: 'Citra' },
  { id: '4', name: 'Dewi' },
  { id: '5', name: 'Alya Sekar Dwinurama'},
];

function Row({ item }) {
  return (
    <View style={st.row}><Text>{item.name}</Text></View>
  );
}

export default function ListDemo() {
  return (
    <FlatList
        style={{ backgroundColor: '#111f38' }}
      data={data}
      keyExtractor={(it) => it.id}
      renderItem={({ item }) => <Row item={item} />}
      ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
      contentContainerStyle={{ padding: 16 }}
    />
  );
}

const st = StyleSheet.create({
  row: { backgroundColor: '#fdd5df', padding: 12, borderRadius: 8 }
});


import { View, Text, StyleSheet } from 'react-native';

export default function InfosScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Informations</Text>

      <View style={styles.card}>
        <Text style={styles.text}>
          Faculté des Sciences Appliquées - Ouarzazate
        </Text>

        <Text style={styles.text}>
          Filière : IAIL S5
        </Text>

        <Text style={styles.text}>
          Module : Développement mobile
        </Text>

        <Text style={styles.text}>
          Les données de cette application sont stockées localement.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#003796',
    marginBottom: 20,
  },
  card: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    gap: 15,
  },
  text: {
    fontSize: 16,
    color: '#333',
  },
});

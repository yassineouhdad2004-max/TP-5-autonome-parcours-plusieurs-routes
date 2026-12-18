
import { useRouter } from 'expo-router';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { activites } from '../../data/activites';

export default function AccueilScreen() {
  const router = useRouter();

  const totalActivites = activites.length;

  const activitesCompletes = activites.filter(
    (item) => item.placesRestantes === 0
  ).length;

  const activitesDisponibles = activites.filter(
    (item) => item.placesRestantes > 0
  ).length;

  const totalPlaces = activites.reduce(
    (total, item) => total + item.placesRestantes,
    0
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>CampusActivités</Text>

      <Text style={styles.subtitle}>
        Bienvenue dans notre application
      </Text>

      <View style={styles.card}>
        <Text style={styles.number}>{totalActivites}</Text>
        <Text>Nombre d'activités</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.number}>{activitesCompletes}</Text>
        <Text>Activités complètes</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.number}>{activitesDisponibles}</Text>
        <Text>Activités disponibles</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.number}>{totalPlaces}</Text>
        <Text>Places restantes</Text>
      </View>

      <Pressable
        style={styles.button}
        onPress={() => router.push('/activites')}
      >
        <Text style={styles.buttonText}>Toutes les activités</Text>
      </Pressable>

      <Pressable
        style={styles.button}
        onPress={() =>
          router.push({
            pathname: '/activites',
            params: {
              categorie: 'atelier',
              disponibles: '1',
            },
          })
        }
      >
        <Text style={styles.buttonText}>Ateliers disponibles</Text>
      </Pressable>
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
    fontSize: 26,
    fontWeight: 'bold',
    color: '#003796',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
    color: '#555',
  },
  card: {
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  number: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#003796',
  },
  button: {
    backgroundColor: '#003796',
    padding: 15,
    borderRadius: 10,
    marginTop: 12,
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});

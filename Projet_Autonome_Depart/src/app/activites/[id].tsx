
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { activites } from '../../data/activites';

export default function DetailActivite() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const activite = activites.find((item) => item.id === id);

  if (!activite) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Activité introuvable</Text>

        <Pressable
          style={styles.button}
          onPress={() => router.replace('/activites')}
        >
          <Text style={styles.buttonText}>Retour à la liste</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{activite.titre}</Text>

      <View style={styles.card}>
        <Text>Catégorie : {activite.categorie}</Text>
        <Text>Capacité : {activite.capacite}</Text>
        <Text>Inscrits : {activite.inscrits}</Text>
        <Text>Places restantes : {activite.placesRestantes}</Text>

        <Text style={styles.status}>
          Statut : {activite.placesRestantes === 0 ? 'Complet' : 'Disponible'}
        </Text>
      </View>

      <Pressable
        style={styles.button}
        onPress={() => {
          if (router.canGoBack()) {
            router.back();
          } else {
            router.replace('/activites');
          }
        }}
      >
        <Text style={styles.buttonText}>Retour</Text>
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
  status: {
    fontWeight: 'bold',
    marginTop: 5,
  },
  button: {
    backgroundColor: '#003796',
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});

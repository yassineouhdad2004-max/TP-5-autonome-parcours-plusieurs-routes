
import { useLocalSearchParams, useRouter } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { activites } from '../../data/activites';
import CarteActivite from '../../components/CarteActivite';

export default function ActivitesScreen() {
  const { categorie, disponibles } = useLocalSearchParams<{
    categorie?: string;
    disponibles?: string;
  }>();

  const router = useRouter();

  const listeFiltree = activites.filter((activite) => {
    const categorieValide =
      !categorie || activite.categorie === categorie;

    const disponibleValide =
      disponibles !== '1' || activite.placesRestantes > 0;

    return categorieValide && disponibleValide;
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Liste des activités</Text>

      <FlatList
        data={listeFiltree}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => router.push(`/activites/${item.id}`)}
          >
            <CarteActivite
              titre={item.titre}
              categorie={item.categorie}
              placesRestantes={item.placesRestantes}
            />
          </Pressable>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Aucune activité ne correspond à ce filtre.
          </Text>
        }
      />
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
    fontSize: 24,
    fontWeight: 'bold',
    color: '#003796',
    marginBottom: 15,
  },
  empty: {
    fontSize: 16,
    color: '#b00020',
    marginTop: 20,
  },
});

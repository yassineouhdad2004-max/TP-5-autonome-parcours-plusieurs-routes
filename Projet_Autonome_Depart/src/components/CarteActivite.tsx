
import { StyleSheet, Text, View } from 'react-native';

type Props = {
  titre: string;
  categorie: string;
  placesRestantes: number;
};

export default function CarteActivite({
  titre,
  categorie,
  placesRestantes,
}: Props) {
  const complet = placesRestantes === 0;

  return (
    <View style={styles.card}>
      <Text style={styles.titre}>{titre}</Text>

      <Text>Catégorie : {categorie}</Text>

      <Text>Places restantes : {placesRestantes}</Text>

      <Text style={styles.statut}>
        Statut : {complet ? 'Complet' : 'Disponible'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 12,
    borderRadius: 10,
    elevation: 2,
  },
  titre: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#003796',
    marginBottom: 5,
  },
  statut: {
    marginTop: 5,
    fontWeight: 'bold',
  },
});

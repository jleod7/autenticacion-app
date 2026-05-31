import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, Image } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { AppStackParamList } from '../../navigation/typeNavigation';
import { detailStyles } from '../../styles/appStyle';
import { getPokemonById } from '../../services/apiService';
import { Pokemon } from '../../types/api';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';

type DetailScreenNavigationProp = StackScreenProps<AppStackParamList, 'Detail'>;

export const DetailScreen = ({ route }: DetailScreenNavigationProp) => {
  const { id } = route.params;
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [imageUri, setImageUri] = useState<string>('');

  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        const data = await getPokemonById(id);
        setPokemon(data);
        const uri =
          data.sprites.other?.["official-artwork"]?.front_default ??
          data.sprites.front_default ??
          'https://via.placeholder.com/300';
        setImageUri(uri || 'https://via.placeholder.com/300');
      } catch (error) {
        setError("Error al cargar el detalle");
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchPokemon();
  }, [id]);

  if (loading) return <LoadingSpinner message="Cargando detalle..." />;
  if (error) return (
    <View style={detailStyles.errorContainer}>
      <Text style={detailStyles.errorText}>{error}</Text>
    </View>
  );

  return (
    <ScrollView style={detailStyles.container} contentContainerStyle={detailStyles.content}>
      <Image
        source={{ uri: imageUri }}
        style={detailStyles.pokemonImage}
        onError={() => setImageUri('https://via.placeholder.com/300')}
      />

      <View style={detailStyles.meta}>
        <View style={detailStyles.badge}>
          <Text style={detailStyles.badgeText}>#{pokemon?.id}</Text>
        </View>
        <Text style={detailStyles.userId}>Exp. base: {pokemon?.base_experience}</Text>
      </View>

      <Text style={detailStyles.title}>{pokemon?.name}</Text>

      <View style={detailStyles.divider} />

      <View style={detailStyles.fieldRow}>
        <Text style={detailStyles.bodyLabel}>Altura</Text>
        <Text style={detailStyles.body}>{pokemon?.height}</Text>
      </View>

      <View style={detailStyles.fieldRow}>
        <Text style={detailStyles.bodyLabel}>Peso</Text>
        <Text style={detailStyles.body}>{pokemon?.weight}</Text>
      </View>

      <View style={detailStyles.fieldRow}>
        <Text style={detailStyles.bodyLabel}>Tipos</Text>
        <Text style={detailStyles.body}>
          {pokemon?.types.map((t) => t.type.name).join(', ')}
        </Text>
      </View>

      <View style={detailStyles.fieldRow}>
        <Text style={detailStyles.bodyLabel}>Habilidades</Text>
        <Text style={detailStyles.body}>
          {pokemon?.abilities.map((a) => a.ability.name).join(', ')}
        </Text>
      </View>
    </ScrollView>
  );
};

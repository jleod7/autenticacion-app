import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { cardStyles } from '../../styles/appStyle';
import { Pokemon } from '../../types/api';

const TYPE_COLORS: Record<string, string> = {
  fire: '#FF6B35', water: '#4A90D9', grass: '#5DBB63',
  electric: '#F7C948', normal: '#9BA4B5', poison: '#A040A0',
  psychic: '#F85888', bug: '#A8B820', rock: '#B8A038',
  ghost: '#705898', dragon: '#7038F8', ice: '#98D8D8',
  fighting: '#C03028', ground: '#E0C068', flying: '#A890F0',
  steel: '#B8B8D0', dark: '#705848', fairy: '#EE99AC',
};

interface CardProps {
  pokemon: Pokemon;
  onPress: () => void;
}

export const Card = ({ onPress, pokemon }: CardProps) => {
  const initialUri =
    pokemon.sprites.other?.["official-artwork"]?.front_default ??
    pokemon.sprites.front_default ??
    'https://via.placeholder.com/150';

  const [imageUri, setImageUri] = useState<string>(initialUri || 'https://via.placeholder.com/150');

  const primaryType = pokemon.types[0]?.type.name ?? 'unknown';

  return (
    <TouchableOpacity style={cardStyles.card} onPress={onPress} activeOpacity={0.7}>
      <Image
        source={{ uri: imageUri }}
        style={cardStyles.image}
        onError={() => setImageUri('https://via.placeholder.com/150')}
      />
      <View style={cardStyles.info}>
        <View style={cardStyles.cardHeader}>
          <Text style={cardStyles.title}>{pokemon.name}</Text>
          <Text style={cardStyles.idBadge}>#{String(pokemon.id).padStart(3, '0')}</Text>
        </View>
        <Text style={cardStyles.body}>Altura: {pokemon.height}</Text>
        <Text style={cardStyles.body}>Peso: {pokemon.weight}</Text>
        <View style={[cardStyles.typeBadge, { backgroundColor: TYPE_COLORS[primaryType] ?? '#9BA4B5' }]}>
          <Text style={cardStyles.typeBadgeText}>{primaryType}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

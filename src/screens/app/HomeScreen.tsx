import { StackScreenProps } from '@react-navigation/stack';
import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { AppStackParamList } from '../../navigation/typeNavigation';
import { homeStyles } from '../../styles/appStyle';
import { Card } from '../../components/ui/Card';
import { logout } from '../../services/authService';
import { useAuth } from '../../hooks/useAuth';
import { usePokemons } from '../../hooks/usePokemons';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { Input } from '../../components/ui/Input';

type HomeScreenNavigationProp = StackScreenProps<AppStackParamList, 'Home'>;

export const HomeScreen = ({ navigation }: HomeScreenNavigationProp) => {
  const { user } = useAuth();
  const { filteredPokemons, loading, error, searchText, setSearchText } = usePokemons();

  const handleLogout = () => {
    Alert.alert("Cerrar sesión", "¿Estás seguro de que deseas cerrar sesión?", [
      { text: "Cancelar", style: "cancel" },
      { text: "Salir", style: "destructive", onPress: () => logout() },
    ]);
  };

  if (loading) return <LoadingSpinner message="Cargando pokemones..." />;
  if (error) return (
    <View style={homeStyles.errorContainer}>
      <Text style={homeStyles.errorText}>{error}</Text>
    </View>
  );

  return (
    <View style={homeStyles.container}>
      <View style={homeStyles.header}>
        <View>
          <Text style={homeStyles.greeting}>¡Hola, Entrenador!</Text>
          <Text style={homeStyles.email} numberOfLines={1}>{user?.email}</Text>
        </View>
        <TouchableOpacity style={homeStyles.logoutBtn} onPress={handleLogout}>
          <Text style={homeStyles.logoutText}>Salir</Text>
        </TouchableOpacity>
      </View>

      <Text style={homeStyles.sectionTitle}>🔴 Pokédex</Text>

      <View style={homeStyles.searchContainer}>
        <Input
          label=""
          placeholder="Buscar pokemon..."
          value={searchText}
          onChangeText={setSearchText}
          autoCapitalize="none"
        />
      </View>

      <FlatList
        data={filteredPokemons}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Card
            pokemon={item}
            onPress={() => navigation.navigate('Detail', { id: item.id })}
          />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={homeStyles.list}
        ListEmptyComponent={
          <View style={homeStyles.emptyContainer}>
            <Text style={homeStyles.emptyText}>No se encontraron pokemones</Text>
          </View>
        }
      />
    </View>
  );
};

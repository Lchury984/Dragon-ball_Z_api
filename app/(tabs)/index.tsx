import React, { useState } from "react";
import {
  FlatList,
  RefreshControl,
  Text,
  View,
  TextInput,
} from "react-native";
import { CharacterCard } from "../../components/CharacterCard";
import { ErrorState } from "../../components/ErrorState";
import { LoadingState } from "../../components/LoadingState";
import { Character } from "../../src/domain/models/Character.model";
import { useCharacters } from "../../src/presentation/hooks/useCharacters";
import { globalStyles } from "../../src/presentation/styles/globalStyles";

/**
 * Pantalla principal de personajes
 */
export default function CharactersScreen() {
  const { characters, loading, error, loadMore, refresh } = useCharacters();
  const [searchQuery, setSearchQuery] = useState("");

  // ✅ Filtrar personajes según búsqueda
  const filteredCharacters = characters.filter((char) =>
    char.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Estado de carga inicial
  if (loading && characters.length === 0) {
    return <LoadingState message="Cargando personajes..." />;
  }

  // Estado de error
  if (error && characters.length === 0) {
    return <ErrorState message={error} />;
  }

  // Renderizar cada personaje
  const renderCharacter = ({ item }: { item: Character }) => (
    <CharacterCard character={item} />
  );

  // Footer de la lista
  const renderFooter = () => {
    if (!loading) return null;
    return (
      <View style={globalStyles.footerLoader}>
        <Text style={{ color: "white" }}>Cargando más personajes...</Text>
      </View>
    );
  };

  return (
    <View style={globalStyles.container}>
      {/* ✅ Campo de búsqueda */}
      <TextInput
        placeholder="Buscar personaje..."
        placeholderTextColor="#B8B8B8"
        style={{
          backgroundColor: "#16213E",
          color: "white",
          padding: 10,
          borderRadius: 8,
          margin: 16,
          borderWidth: 1,
          borderColor: "#2E2E48",
        }}
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      {/* Lista de personajes filtrada */}
      <FlatList
        data={filteredCharacters}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderCharacter}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={refresh} />
        }
        contentContainerStyle={globalStyles.listContent}
      />
    </View>
  );
}

import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { Character } from "../src/domain/models/Character.model";
import { globalStyles } from "../src/presentation/styles/globalStyles";

interface CharacterCardProps {
  character: Character;
}

export const CharacterCard: React.FC<CharacterCardProps> = ({ character }) => {
  const router = useRouter();

  const handlePress = () => {
    router.push(`/character/${character.id}`);
  };

  return (
    <TouchableOpacity
      style={globalStyles.characterCard}
      onPress={handlePress}
      activeOpacity={0.7}
    >
      <Image
        source={{ uri: character.image }}
        style={globalStyles.characterImage}
        contentFit="contain"
        transition={300}
      />

      <View style={globalStyles.characterInfo}>
        {/* ✅ Nombre */}
        <Text style={globalStyles.characterName} numberOfLines={1}>
          {character.name}
        </Text>

        {/* ✅ Raza y género */}
        <Text style={globalStyles.characterRace}>
          {character.race} • {character.gender}
        </Text>

        {/* ✅ Ki base */}
        <Text style={globalStyles.characterKi}>Ki: {character.ki}</Text>

        {/* ✅ NUEVA INFO: Ki máximo */}
        <Text style={globalStyles.characterKi}>
          Ki Máximo: {character.maxKi}
        </Text>

        {/* ✅ NUEVA INFO: Afiliación */}
        <Text style={globalStyles.characterKi}>
          Afiliación: {character.affiliation}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

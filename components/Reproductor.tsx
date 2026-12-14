import { Alert, Image, Pressable, StyleSheet, View } from "react-native";
import React, { useEffect, useRef, useState } from "react";
import Slider from '@react-native-community/slider';
import { Audio } from "expo-av";
import { Icon, IconButton, Text, useTheme } from "react-native-paper";
import { Emisora } from "../model/Types";

type ReproductorProps = {
  emisora: Emisora;
  setEmisora: (emisora: Emisora | undefined) => void;
};

export default function Reproductor({ emisora, setEmisora }: ReproductorProps) {
  const tema = useTheme();
  const radio = useRef(new Audio.Sound());
  const [reproduciendo, setReproduciendo] = useState<boolean | undefined>(false);
  const [volumen, setVolumen] = useState(1);

  function reproducir() {
    setReproduciendo(undefined);
    radio.current
      .loadAsync({ uri: emisora.url }, { shouldPlay: true, volume: volumen })
      .then(() => setReproduciendo(true))
      .catch((error: Error) => {
        setReproduciendo(false);
        Alert.alert("Error", error.message);
      });
  }

  function detenerReproduccion() {
    setReproduciendo(false);
    radio.current.unloadAsync().catch(() => {});
  }

  function playPulsado() {
    if (reproduciendo === false) {
      reproducir();
    } else if (reproduciendo === true) {
      detenerReproduccion();
    }
  }

  useEffect(() => {
    if (reproduciendo === true) {
      radio.current.setVolumeAsync(volumen).catch(() => {});
    }
  }, [volumen]);

  useEffect(() => {
    return () => {
      radio.current.unloadAsync().catch(() => {});
    };
  }, []);

  return (
    <View style={styles.contenedor}>
      <Pressable
        style={styles.fondo}
        onPress={() => {
          detenerReproduccion();
          setEmisora(undefined);
        }}
      />

      <View style={[styles.panel, { backgroundColor: tema.colors.elevation.level3 }]}>
        <Image source={{ uri: emisora.icono }} style={styles.imagen} resizeMode="contain" />

        <Text variant="titleLarge" style={styles.centrado}>{emisora.nombre}</Text>

        <View style={styles.filaPais}>
          <Image
            source={{ uri: `https://flagsapi.com/${emisora.codigoPais}/flat/32.png` }}
            style={styles.bandera}
          />
          <Text variant="bodyMedium">{emisora.pais}</Text>
        </View>

        <View style={styles.centrado}>
          <IconButton
            icon={reproduciendo ? 'pause-circle' : 'play-circle'}
            size={64}
            iconColor={tema.colors.primary}
            loading={reproduciendo === undefined}
            onPress={playPulsado}
          />
        </View>

        <View style={styles.filaVolumen}>
          <Icon source="volume-low" size={22} color={tema.colors.onSurfaceVariant} />
          <Slider
            style={styles.slider}
            minimumValue={0}
            maximumValue={1}
            step={0.01}
            value={volumen}
            onValueChange={setVolumen}
          />
          <Icon source="volume-high" size={22} color={tema.colors.onSurfaceVariant} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { flex: 1 },
  fondo: { flex: 1, backgroundColor: "rgba(0,0,0,0.4)" },
  panel: {
    width: "100%",
    position: "absolute",
    bottom: 0,
    padding: 4,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
  },
  imagen: {
    width: "100%",
    aspectRatio: 1,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  centrado: { textAlign: "center", alignItems: "center", marginTop: 8 },
  filaPais: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    marginTop: 4,
  },
  bandera: { width: 32, height: 24 },
  filaVolumen: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingBottom: 16,
    gap: 8,
  },
  slider: { flex: 1 },
});

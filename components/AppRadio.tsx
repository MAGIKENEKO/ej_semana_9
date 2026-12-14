import { ActivityIndicator, Alert, FlatList, Modal, StyleSheet, View } from "react-native";
import React, { useCallback, useEffect, useState } from "react";
import { Icon, MD3Theme, Searchbar, Switch, Text } from "react-native-paper";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Emisora, Emisoras } from "../model/Types";
import { consultarEmisoras } from "../repository/RadioRepository";
import EmisoraCard from "./EmisoraCard";
import Reproductor from "./Reproductor";
import { temaClaro } from "../themes/TemaClaro";
import { temaOscuro } from "../themes/TemaOscuro";

type AppRadioProps = {
  tema: MD3Theme;
  setTema: (tema: MD3Theme) => void;
};

export default function AppRadio({ tema, setTema }: AppRadioProps) {
  const [emisora, setEmisora] = useState<Emisora | undefined>(undefined);
  const [busqueda, setBusqueda] = useState("");
  const [listaEmisoras, setListaEmisoras] = useState<Emisoras>([]);
  const [temaOscuroActivado, setTemaOscuroActivado] = useState(tema === temaOscuro);
  const [offset, setOffset] = useState(0);
  const [cargando, setCargando] = useState(false);

  function accionConsultarEmisoras(desde: number = offset, listaActual: Emisoras = listaEmisoras) {
    if (cargando || busqueda.trim() === "") {
      return;
    }
    setCargando(true);
    consultarEmisoras(busqueda, desde, 10)
      .then((lista) => {
        setListaEmisoras([...listaActual, ...lista]);
        setOffset(desde + 10);
      })
      .catch((error: Error) => Alert.alert("Error", error.message))
      .finally(() => setCargando(false));
  }

  function buscarEmisoras() {
    setListaEmisoras([]);
    setOffset(0);
    accionConsultarEmisoras(0, []);
  }

  function cambiarTema() {
    if (temaOscuroActivado) {
      setTema(temaOscuro);
    } else {
      setTema(temaClaro);
    }
    AsyncStorage.setItem("tema", temaOscuroActivado ? "oscuro" : "claro");
  }

  useEffect(() => {
    cambiarTema();
  }, [temaOscuroActivado]);

  const renderItem = useCallback(
    ({ item }: { item: Emisora }) => <EmisoraCard emisora={item} setEmisora={setEmisora} />,
    [emisora]
  );

  return (
    <View style={[styles.contenedor, { backgroundColor: tema.colors.background }]}>
      <Text variant="titleLarge" style={styles.titulo}>
        Radios del Mundo
      </Text>
      <Searchbar
        style={styles.buscador}
        value={busqueda}
        onChangeText={setBusqueda}
        onSubmitEditing={buscarEmisoras}
        onIconPress={buscarEmisoras}
      />
      <FlatList
        data={listaEmisoras}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.lista}
        onEndReached={() => accionConsultarEmisoras()}
        onEndReachedThreshold={0.5}
        ListFooterComponent={cargando ? <ActivityIndicator /> : null}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
      />

      <View style={styles.filaTema}>
        <Icon source="weather-sunny" size={20} color={temaOscuroActivado ? tema.colors.onSurfaceDisabled : tema.colors.onSurface} />
        <Switch value={temaOscuroActivado} onValueChange={setTemaOscuroActivado} />
        <Icon source="weather-night" size={20} color={temaOscuroActivado ? tema.colors.onSurface : tema.colors.onSurfaceDisabled} />
      </View>

      {emisora !== undefined && (
        <Modal visible={true} transparent={true} animationType="slide" onRequestClose={() => setEmisora(undefined)}>
          <Reproductor emisora={emisora} setEmisora={setEmisora} />
        </Modal>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    paddingTop: 32,
  },
  titulo: {
    textAlign: "center",
    marginTop: 16,
  },
  buscador: {
    margin: 16,
  },
  lista: {
    paddingHorizontal: 16,
    gap: 10,
  },
  filaTema: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: 8,
    padding: 16,
  },
});

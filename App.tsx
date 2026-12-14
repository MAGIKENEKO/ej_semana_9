import { View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { MD3Theme, PaperProvider } from 'react-native-paper'
import AsyncStorage from '@react-native-async-storage/async-storage'
import AppRadio from './components/AppRadio'
import { temaClaro } from './themes/TemaClaro'
import { temaOscuro } from './themes/TemaOscuro'

export default function App() {
  const [tema, setTema] = useState<MD3Theme | undefined>(undefined)

  useEffect(() => {
    cargarTemaInicial()
  }, [])

  function cargarTemaInicial() {
    AsyncStorage.getItem("tema")
      .then((valor) => {
        if (valor === "oscuro") {
          setTema(temaOscuro)
        } else {
          setTema(temaClaro)
        }
      })
      .catch(() => setTema(temaClaro))
  }

  if (tema === undefined) {
    return <View />
  }

  return (
    <PaperProvider theme={tema}>
      <AppRadio tema={tema} setTema={setTema} />
    </PaperProvider>
  )
}

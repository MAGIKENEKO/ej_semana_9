import { FlatList, StyleSheet } from 'react-native'
import React from 'react'
import { Emisora } from '../model/Types'
import { Avatar, Card, Chip } from 'react-native-paper';

type EmisoraCardProps = {
  emisora: Emisora,
  setEmisora: (emisora: Emisora | undefined) => void;
}

const EmisoraCardLambda = ({ emisora, setEmisora }: EmisoraCardProps) => {
  return (
    <Card onPress={() => setEmisora(emisora)}>
      <Card.Title
        title={emisora.nombre}
        subtitle={`${emisora.pais} (${emisora.idioma})`}
        left={(props) => (
          <Avatar.Image {...props} source={{ uri: emisora.icono }} style={styles.avatar} />
        )} />
      <Card.Content>
        <FlatList
          data={emisora.tags}
          keyExtractor={(tag, i) => `${tag}-${i}`}
          numColumns={4}
          scrollEnabled={false}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          columnWrapperStyle={styles.columnas}
          renderItem={({ item }) => <Chip compact>{item}</Chip>} />
      </Card.Content>
    </Card>
  )
}

const EmisoraCard = React.memo(
  EmisoraCardLambda,
  (prevProps, nextProps) => prevProps.emisora.id === nextProps.emisora.id
)

export default EmisoraCard

const styles = StyleSheet.create({
  avatar: { backgroundColor: 'white' },
  columnas: { gap: 8, marginBottom: 8 },
})

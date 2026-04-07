import { View, Image, StyleSheet } from "react-native";

type MeuCabecalho = {
  uri_imagem: string;
};

export default function MeuCabecalho({ uri_imagem }: MeuCabecalho) {
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: uri_imagem }}
        style={styles.image}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginBottom: 60,
  },

  image: {
    width: 80,
    height: 80,
  },
});
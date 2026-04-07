import { View, Button, StyleSheet } from "react-native";

type MeuBotao = {
  title: string;
};

export default function MeuBotao({ title }: MeuBotao) {
  return (
    <View style={styles.container}>
      <Button title={title} onPress={() => {}} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 40,
  },
});
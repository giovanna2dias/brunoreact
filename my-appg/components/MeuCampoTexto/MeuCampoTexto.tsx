import { View, Text, TextInput, StyleSheet } from "react-native";

type MeuCampoTexto = {
  label: string;
  placeholder: string;
};

export default function MeuCampoTexto({ label, placeholder }: MeuCampoTexto) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#aaa"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },

  label: {
    color: "#fff",
    marginBottom: 5,
    fontSize: 16,
  },

  input: {
    backgroundColor: "#083c53",
    padding: 12,
    borderRadius: 10,
    color: "#fff",
  },
});
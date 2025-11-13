import * as Clipboard from "expo-clipboard";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect } from "react";
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import QRCode from "react-native-qrcode-svg";
import { supabase } from "../supabase/supabaseClient";

export default function PagamentoScreen() {
  const { nome, whatsapp, servico, valor, data } = useLocalSearchParams();
  const router = useRouter();
  const chavePix = "vitallarissa20@gmail.com";

  const payloadPix = `00020126360014BR.GOV.BCB.PIX0114${chavePix}520400005303986540${valor}5802BR5920Tarot Agenda6009Rio de Janeiro62070503***6304`;

  const salvarAgendamento = async () => {
    const { error } = await supabase.from("agendamentos").insert([
      {
        nome,
        whatsapp,
        servico,
        valor,
        data,
        pago: true,
      },
    ]);

    if (error) {
      alert("Erro ao salvar o agendamento: " + error.message);
    } else {
      alert("Agendamento confirmado com sucesso!");
      router.push("/tabs");
    }
  };

  const copiarChave = async () => {
    await Clipboard.setStringAsync(chavePix);
    Alert.alert("Chave PIX copiada!", chavePix);
  };

  useEffect(() => {
    console.log("Dados recebidos:", { nome, whatsapp, servico, valor, data });
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Pagamento via PIX</Text>

      <Text style={styles.text}>Nome: {nome}</Text>
      <Text style={styles.text}>WhatsApp: {whatsapp}</Text>
      <Text style={styles.text}>Atendimento: {servico}</Text>
      <Text style={styles.text}>Valor: R$ {valor}</Text>
      <Text style={styles.text}>
        Data e hora escolhidas: {new Date(data).toLocaleString()}
      </Text>

      <Text style={styles.subtitle}>Escaneie o QR Code abaixo para pagar:</Text>
      <View style={styles.qrContainer}>
        <QRCode value={payloadPix} size={220} />
      </View>

      <View style={styles.pixRow}>
        <Text style={styles.pixKey}>{chavePix}</Text>
        <TouchableOpacity style={styles.copyButton} onPress={copiarChave}>
          <Text style={styles.copyText}>📋 Copiar</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.confirmar} onPress={salvarAgendamento}>
        <Text style={styles.confirmarText}>Confirmar pagamento e salvar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, alignItems: "center" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  subtitle: { marginTop: 20, fontSize: 16, fontWeight: "600" },
  text: { fontSize: 16, marginVertical: 4, textAlign: "center" },
  qrContainer: { marginVertical: 20, backgroundColor: "#fff", padding: 15, borderRadius: 10 },
  pixRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 10,
  },
  pixKey: { fontSize: 16, fontWeight: "600", marginRight: 10 },
  copyButton: {
    backgroundColor: "#A1CEDC",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  copyText: { color: "#fff", fontWeight: "bold" },
  confirmar: { backgroundColor: "#4CAF50", padding: 14, borderRadius: 8, alignItems: "center", marginVertical: 20 },
  confirmarText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
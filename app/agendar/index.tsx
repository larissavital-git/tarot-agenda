import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function AgendarScreen() {
  const router = useRouter();
  const [nome, setNome] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [selectedServico, setSelectedServico] = useState("");
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [showDateList, setShowDateList] = useState(false);
  const [showTimeList, setShowTimeList] = useState(false);

  const servicos = [
    { nome: "Pergunta Avulsa - 1 Pergunta", valor: 20 },
    { nome: "Perguntas Avulsas - 2 Perguntas", valor: 40 },
    { nome: "Perguntas Avulsas - 3 Perguntas", valor: 50 },
    {
      nome: "Atendimento de 30 minutos livres (áudios WhatsApp)",
      valor: 60,
    },
    {
      nome: "Leitura Personalizada nº01 (9 perguntas por escrito, entrega após 24h)",
      valor: 60,
      aviso:
        "O atendimento será enviado por escrito no WhatsApp após 24 horas. Entrarei em contato para que envie suas perguntas dentro do prazo de até 3 horas.",
    },
    {
      nome: "Atendimento de 1 hora livre (áudios WhatsApp)",
      valor: 90,
    },
    {
      nome: "Atendimento Personalizado nº02 (9 perguntas + 5 interpretações por áudio após o envio principal)",
      valor: 90,
      aviso:
        "O atendimento será enviado por escrito no WhatsApp após 24 horas. Entrarei em contato para que envie suas perguntas dentro do prazo de até 3 horas.",
    },
  ];

  // Gera os próximos 10 dias úteis
  const generateWeekdays = () => {
    const days: Date[] = [];
    const today = new Date();
    for (let i = 0; i < 15; i++) {
      const next = new Date(today);
      next.setDate(today.getDate() + i);
      const day = next.getDay(); // 0 = domingo, 6 = sábado
      if (day !== 0 && day !== 6) {
        days.push(next);
      }
    }
    return days;
  };

  // Gera horários de 10h às 18h
  const availableTimes = Array.from({ length: 9 }, (_, i) => `${10 + i}:00`);

  const onAgendar = () => {
    if (!nome || !whatsapp || !selectedServico || !selectedDate || !selectedTime) {
      alert("Preencha todos os campos antes de continuar.");
      return;
    }

    const dataCompleta = new Date(selectedDate);
    const [hour, minute] = selectedTime.split(":").map(Number);
    dataCompleta.setHours(hour, minute, 0);

    router.push({
      pathname: "/pagamento",
      params: {
        nome,
        whatsapp,
        servico: selectedServico,
        valor: servicos.find((s) => s.nome === selectedServico)?.valor || 0,
        data: dataCompleta.toISOString(),
      },
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Agendamento de Atendimento</Text>

      <Text style={styles.label}>Nome completo:</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu nome"
        value={nome}
        onChangeText={setNome}
      />

      <Text style={styles.label}>Número do WhatsApp:</Text>
      <TextInput
        style={styles.input}
        placeholder="(DDD) 99999-9999"
        keyboardType="phone-pad"
        value={whatsapp}
        onChangeText={setWhatsapp}
      />

      <Text style={styles.label}>Escolha o tipo de atendimento:</Text>
      {servicos.map((s, index) => (
        <TouchableOpacity
          key={index}
          style={[
            styles.servico,
            selectedServico === s.nome && styles.servicoSelecionado,
          ]}
          onPress={() => setSelectedServico(s.nome)}
        >
          <Text style={styles.servicoNome}>{s.nome}</Text>
          <Text style={styles.servicoValor}>R$ {s.valor}</Text>
          {s.aviso && <Text style={styles.servicoAviso}>{s.aviso}</Text>}
        </TouchableOpacity>
      ))}

      <Text style={styles.label}>Escolha a data e hora:</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => setShowDateList(!showDateList)}
      >
        <Text style={styles.buttonText}>
          {selectedDate
            ? `📅 ${selectedDate.toLocaleDateString()}`
            : "Selecionar data"}
        </Text>
      </TouchableOpacity>

      {showDateList && (
        <FlatList
          data={generateWeekdays()}
          keyExtractor={(item) => item.toISOString()}
          horizontal
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.dateItem,
                selectedDate?.toDateString() === item.toDateString() &&
                  styles.selectedDate,
              ]}
              onPress={() => {
                setSelectedDate(item);
                setShowDateList(false);
                setShowTimeList(true);
              }}
            >
              <Text style={styles.dateText}>
                {item.toLocaleDateString("pt-BR", {
                  weekday: "short",
                  day: "2-digit",
                  month: "2-digit",
                })}
              </Text>
            </TouchableOpacity>
          )}
        />
      )}

      {showTimeList && (
        <View style={styles.timeContainer}>
          <Text style={styles.label}>Selecione o horário:</Text>
          <View style={styles.timeList}>
            {availableTimes.map((time) => (
              <TouchableOpacity
                key={time}
                style={[
                  styles.timeItem,
                  selectedTime === time && styles.selectedTime,
                ]}
                onPress={() => setSelectedTime(time)}
              >
                <Text style={styles.timeText}>{time}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      {selectedTime && (
        <Text style={styles.confirmationText}>
          Dia: {selectedDate?.toLocaleDateString()} às {selectedTime}
        </Text>
      )}

      <TouchableOpacity style={styles.confirmar} onPress={onAgendar}>
        <Text style={styles.confirmarText}>Prosseguir para pagamento</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  label: { marginTop: 15, fontWeight: "600" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginTop: 5,
  },
  servico: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 10,
    marginTop: 10,
  },
  servicoSelecionado: { borderColor: "#4CAF50", backgroundColor: "#e8f5e9" },
  servicoNome: { fontWeight: "600" },
  servicoValor: { color: "#333" },
  servicoAviso: { fontSize: 12, color: "#555", marginTop: 5 },
  button: {
    backgroundColor: "#A1CEDC",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
  dateItem: {
    padding: 10,
    margin: 5,
    backgroundColor: "#ddd",
    borderRadius: 8,
  },
  selectedDate: { backgroundColor: "#4CAF50" },
  dateText: { color: "#000" },
  timeContainer: { marginTop: 10 },
  timeList: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  timeItem: {
    backgroundColor: "#ddd",
    padding: 10,
    margin: 5,
    borderRadius: 8,
    minWidth: 70,
    alignItems: "center",
  },
  selectedTime: { backgroundColor: "#4CAF50" },
  timeText: { color: "#000" },
  confirmationText: {
    textAlign: "center",
    marginTop: 10,
    fontWeight: "600",
  },
  confirmar: {
    backgroundColor: "#4CAF50",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginVertical: 20,
  },
  confirmarText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import React, { useState } from 'react';
import { Alert, ScrollView, TouchableOpacity, View } from 'react-native';

export default function ServicosScreen() {
  const [pagando, setPagando] = useState(false);

  const servicos = [
    {
      id: 1,
      titulo: 'Perguntas Avulsas',
      descricao: '1 pergunta - R$20 | 2 perguntas - R$40 | 3 perguntas - R$50',
      valor: 20,
    },
    {
      id: 2,
      titulo: 'Atendimento por Áudios (30 min)',
      descricao: 'Atendimento de 30 minutos por áudios no WhatsApp.',
      valor: 60,
    },
    {
      id: 3,
      titulo: 'Leitura Personalizada Nº01',
      descricao:
        'Até 9 perguntas com interpretação por escrito. Agendamento só após 24h.',
      valor: 60,
    },
    {
      id: 4,
      titulo: 'Atendimento por Áudios (1h)',
      descricao: 'Sessão de 1 hora por áudios no WhatsApp.',
      valor: 90,
    },
    {
      id: 5,
      titulo: 'Leitura Personalizada Nº02',
      descricao:
        'Até 9 perguntas com interpretação escrita + 5 perguntas extras após o envio. Só após 24h.',
      valor: 90,
    },
  ];

  const pagarPix = (servico: any) => {
    setPagando(true);
    setTimeout(() => {
      setPagando(false);
      Alert.alert(
        'Pagamento via Pix',
        `Envie R$${servico.valor.toFixed(2)} para a chave: vitallarissa20@gmail.com\n\nDepois, envie o comprovante no WhatsApp.`
      );
    }, 500);
  };

  return (
    <ThemedView style={{ flex: 1, padding: 20 }}>
      <ScrollView>
        <ThemedText type="title" style={{ marginBottom: 16, textAlign: 'center' }}>
          💫 Serviços Disponíveis 💫
        </ThemedText>

        {servicos.map((servico) => (
          <View
            key={servico.id}
            style={{
              backgroundColor: '#fff',
              padding: 16,
              borderRadius: 16,
              marginBottom: 12,
              shadowColor: '#000',
              shadowOpacity: 0.1,
              shadowRadius: 6,
              elevation: 3,
            }}
          >
            <ThemedText type="subtitle">{servico.titulo}</ThemedText>
            <ThemedText style={{ marginTop: 6 }}>{servico.descricao}</ThemedText>
            <ThemedText style={{ marginTop: 8, fontWeight: 'bold' }}>
              Valor: R${servico.valor}
            </ThemedText>

            <TouchableOpacity
              onPress={() => pagarPix(servico)}
              style={{
                backgroundColor: '#A020F0',
                padding: 10,
                borderRadius: 10,
                marginTop: 12,
              }}
            >
              <ThemedText style={{ textAlign: 'center', color: '#fff' }}>
                {pagando ? 'Processando...' : 'Pagar com Pix'}
              </ThemedText>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </ThemedView>
  );
}

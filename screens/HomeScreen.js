import React, { useCallback, useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { styles } from "./theme";
import { CHAVE_TREINOS, ETAPAS, MINUTOS_TOTAIS } from "../data/treino";

const MESES = [
  "jan",
  "fev",
  "mar",
  "abr",
  "mai",
  "jun",
  "jul",
  "ago",
  "set",
  "out",
  "nov",
  "dez",
];

function formatarDataCurta(iso) {
  const data = new Date(iso);
  if (Number.isNaN(data.getTime())) return "";
  const dia = String(data.getDate()).padStart(2, "0");
  return `${dia} ${MESES[data.getMonth()]}`;
}

export default function HomeScreen({ navigation }) {
  const [treinos, setTreinos] = useState([]);

  useFocusEffect(
    useCallback(() => {
      let ativo = true;

      (async () => {
        try {
          const dados = await AsyncStorage.getItem(CHAVE_TREINOS);
          const lista = dados ? JSON.parse(dados) : [];
          if (ativo) {
            setTreinos(Array.isArray(lista) ? lista : []);
          }
        } catch (erro) {
          if (ativo) {
            setTreinos([]);
          }
        }
      })();

      return () => {
        ativo = false;
      };
    }, [])
  );

  const ultimo = treinos[0];
  const minutosTotais = treinos.reduce(
    (total, item) => total + (Number(item.minutos) || 0),
    0
  );

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.scroll}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.section}>
        <Text style={styles.kicker}>Rotina sugerida · 06:30</Text>
        <Text style={styles.title}>
          Bom dia! Sua missão de hoje está pronta.
        </Text>
        <Text style={styles.subtitle}>
          Um circuito curto de {MINUTOS_TOTAIS} minutos para acordar o corpo e
          começar o dia com energia.
        </Text>
      </View>

      <View style={styles.statRow}>
        <View style={styles.stat}>
          <Text style={styles.bigNumber}>{treinos.length}</Text>
          <Text style={styles.statLabel}>treinos concluídos</Text>
        </View>
        <View style={[styles.stat, styles.statLast]}>
          <Text style={styles.bigNumber}>{minutosTotais}</Text>
          <Text style={styles.statLabel}>minutos treinados</Text>
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.cardTitle}>Missão de hoje</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{ETAPAS.length} etapas</Text>
          </View>
        </View>
        <Text style={styles.cardText}>
          Aquecimento, força, core, cardio curto e alongamento. Marque cada
          etapa e o app registra seu treino automaticamente.
        </Text>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => navigation.navigate("Treino")}
          activeOpacity={0.85}
        >
          <Text style={styles.primaryButtonText}>Começar treino</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => navigation.navigate("Progresso")}
          activeOpacity={0.85}
        >
          <Text style={styles.secondaryButtonText}>Ver meu progresso</Text>
        </TouchableOpacity>
      </View>

      {ultimo ? (
        <View style={styles.card}>
          <Text style={styles.kicker}>Último treino</Text>
          <Text style={styles.cardTitle}>
            {formatarDataCurta(ultimo.data)} · {ultimo.minutos || MINUTOS_TOTAIS}{" "}
            min
          </Text>
          <Text style={styles.cardText}>
            Continue mantendo a constância. Cada treino conta para o seu
            desempenho.
          </Text>
        </View>
      ) : (
        <View style={styles.card}>
          <Text style={styles.kicker}>Primeira vez aqui?</Text>
          <Text style={styles.cardTitle}>Comece pela missão de hoje</Text>
          <Text style={styles.cardText}>
            Ao concluir todas as etapas, seu treino aparece no histórico da tela
            de desempenho.
          </Text>
        </View>
      )}

      <Text style={styles.footerInfo}>
        O horário 06:30 é uma sugestão de rotina, não um alarme do sistema.
        Adapte o circuito ao seu condicionamento.
      </Text>
    </ScrollView>
  );
}

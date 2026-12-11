import React, { useCallback, useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { styles } from "./theme";
import { CHAVE_TREINOS } from "../data/treino";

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

function formatarData(iso) {
  const data = new Date(iso);

  if (Number.isNaN(data.getTime())) {
    return { dia: "Data indisponível", hora: "" };
  }

  const dia = String(data.getDate()).padStart(2, "0");
  const mes = MESES[data.getMonth()];
  const ano = data.getFullYear();
  const hora = String(data.getHours()).padStart(2, "0");
  const minuto = String(data.getMinutes()).padStart(2, "0");

  return {
    dia: `${dia} ${mes} ${ano}`,
    hora: `${hora}:${minuto}`,
  };
}

export default function ProgressoScreen({ navigation }) {
  const [treinos, setTreinos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useFocusEffect(
    useCallback(() => {
      let ativo = true;
      setCarregando(true);

      (async () => {
        try {
          const dados = await AsyncStorage.getItem(CHAVE_TREINOS);
          const lista = dados ? JSON.parse(dados) : [];
          if (ativo) {
            setTreinos(Array.isArray(lista) ? lista : []);
          }
        } catch (falha) {
          if (ativo) {
            setTreinos([]);
          }
        } finally {
          if (ativo) {
            setCarregando(false);
          }
        }
      })();

      return () => {
        ativo = false;
      };
    }, [])
  );

  const totalMinutos = treinos.reduce(
    (total, item) => total + (Number(item.minutos) || 0),
    0
  );
  const mediaMinutos = treinos.length
    ? Math.round(totalMinutos / treinos.length)
    : 0;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.scroll}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.section}>
        <Text style={styles.kicker}>Seu desempenho</Text>
        <Text style={styles.title}>Acompanhe sua constância</Text>
        <Text style={styles.subtitle}>
          Cada treino concluído fica registrado aqui, com data, duração e número
          de etapas.
        </Text>
      </View>

      <View style={styles.statRow}>
        <View style={styles.stat}>
          <Text style={styles.bigNumber}>{treinos.length}</Text>
          <Text style={styles.statLabel}>treinos</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.bigNumber}>{totalMinutos}</Text>
          <Text style={styles.statLabel}>minutos</Text>
        </View>
        <View style={[styles.stat, styles.statLast]}>
          <Text style={styles.bigNumber}>{mediaMinutos}</Text>
          <Text style={styles.statLabel}>min / treino</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Histórico</Text>

        {carregando ? (
          <Text style={styles.loadingText}>Carregando histórico...</Text>
        ) : null}

        {!carregando && treinos.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyEmoji}>📈</Text>
            <Text style={styles.emptyTitle}>Nenhum treino registrado ainda</Text>
            <Text style={styles.emptyText}>
              Conclua a missão de hoje para começar seu histórico de desempenho.
            </Text>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => navigation.navigate("Treino")}
              activeOpacity={0.85}
            >
              <Text style={styles.primaryButtonText}>Fazer missão de hoje</Text>
            </TouchableOpacity>
          </View>
        ) : null}

        {treinos.map((item, index) => {
          const quando = formatarData(item.data);

          return (
            <View key={item.id || `${index}`} style={styles.listItem}>
              <View style={styles.listBody}>
                <Text style={styles.listDate}>{quando.dia}</Text>
                <Text style={styles.listMeta}>
                  {quando.hora ? `${quando.hora} · ` : ""}
                  {item.minutos || 0} min
                </Text>
              </View>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>
                  {item.etapas || 0} etapas
                </Text>
              </View>
            </View>
          );
        })}
      </View>

      <Text style={styles.footerInfo}>
        Os dados ficam salvos apenas neste dispositivo.
      </Text>
    </ScrollView>
  );
}

import React, { useCallback, useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { styles } from "./theme";
import {
  CHAVE_PROGRESSO,
  CHAVE_TREINOS,
  ETAPAS,
  MINUTOS_TOTAIS,
} from "../data/treino";

export default function TreinoScreen({ navigation }) {
  const [concluidas, setConcluidas] = useState([]);
  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState("");

  useFocusEffect(
    useCallback(() => {
      let ativo = true;

      (async () => {
        try {
          const dados = await AsyncStorage.getItem(CHAVE_PROGRESSO);
          const lista = dados ? JSON.parse(dados) : [];
          if (ativo) {
            setConcluidas(Array.isArray(lista) ? lista : []);
          }
        } catch (falha) {
          if (ativo) {
            setConcluidas([]);
          }
        }
      })();

      return () => {
        ativo = false;
      };
    }, [])
  );

  function alternarEtapa(id) {
    setMensagem("");
    setErro("");

    setConcluidas((atual) => {
      const proximas = atual.includes(id)
        ? atual.filter((item) => item !== id)
        : [...atual, id];

      AsyncStorage.setItem(CHAVE_PROGRESSO, JSON.stringify(proximas)).catch(
        () => {}
      );

      return proximas;
    });
  }

  async function concluirTreino() {
    try {
      const dados = await AsyncStorage.getItem(CHAVE_TREINOS);
      let historico = [];

      try {
        const lista = dados ? JSON.parse(dados) : [];
        historico = Array.isArray(lista) ? lista : [];
      } catch (falha) {
        historico = [];
      }

      const registro = {
        id: `${Date.now()}`,
        data: new Date().toISOString(),
        minutos: MINUTOS_TOTAIS,
        etapas: ETAPAS.length,
      };

      await AsyncStorage.setItem(
        CHAVE_TREINOS,
        JSON.stringify([registro, ...historico])
      );
      await AsyncStorage.removeItem(CHAVE_PROGRESSO);

      setConcluidas([]);
      setErro("");
      setMensagem("Treino concluído! Seu progresso foi salvo.");
    } catch (falha) {
      setErro("Não foi possível salvar o treino. Tente novamente.");
    }
  }

  function limparMarcacoes() {
    setConcluidas([]);
    setMensagem("");
    setErro("");
    AsyncStorage.removeItem(CHAVE_PROGRESSO).catch(() => {});
  }

  const percentual = Math.round((concluidas.length / ETAPAS.length) * 100);
  const completo = concluidas.length === ETAPAS.length;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.scroll}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.section}>
        <Text style={styles.kicker}>Circuito de hoje</Text>
        <Text style={styles.title}>
          {ETAPAS.length} etapas · {MINUTOS_TOTAIS} minutos
        </Text>
        <Text style={styles.subtitle}>
          Toque em cada etapa para marcar como concluída. Seu progresso fica
          salvo mesmo se você sair da tela.
        </Text>
      </View>

      {mensagem ? (
        <View style={styles.banner}>
          <Text style={styles.bannerText}>{mensagem}</Text>
        </View>
      ) : null}

      {erro ? (
        <View style={[styles.banner, styles.errorBanner]}>
          <Text style={styles.bannerText}>{erro}</Text>
        </View>
      ) : null}

      <View style={styles.progressCard}>
        <View style={styles.row}>
          <Text style={styles.progressTitle}>Progresso</Text>
          <Text style={styles.progressPercent}>{percentual}%</Text>
        </View>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${percentual}%` }]} />
        </View>
        <Text style={styles.progressCaption}>
          {concluidas.length} de {ETAPAS.length} etapas concluídas
        </Text>
      </View>

      {ETAPAS.map((etapa) => {
        const feita = concluidas.includes(etapa.id);

        return (
          <TouchableOpacity
            key={etapa.id}
            style={[styles.step, feita && styles.stepDone]}
            onPress={() => alternarEtapa(etapa.id)}
            activeOpacity={0.85}
          >
            <Text style={styles.stepEmoji}>{etapa.emoji}</Text>
            <View style={styles.stepBody}>
              <Text style={styles.stepTitle}>{etapa.titulo}</Text>
              <Text style={styles.stepDesc}>{etapa.descricao}</Text>
              <Text style={styles.stepMeta}>{etapa.minutos} min</Text>
            </View>
            <View style={[styles.check, feita && styles.checkDone]}>
              {feita ? <Text style={styles.checkMark}>✓</Text> : null}
            </View>
          </TouchableOpacity>
        );
      })}

      <TouchableOpacity
        style={[styles.primaryButton, !completo && styles.buttonDisabled]}
        onPress={concluirTreino}
        disabled={!completo}
        activeOpacity={0.85}
      >
        <Text style={styles.primaryButtonText}>Concluir treino</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.ghostButton}
        onPress={limparMarcacoes}
        activeOpacity={0.85}
      >
        <Text style={styles.ghostButtonText}>Limpar marcações</Text>
      </TouchableOpacity>

      {mensagem ? (
        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => navigation.navigate("Inicio")}
          activeOpacity={0.85}
        >
          <Text style={styles.secondaryButtonText}>Voltar ao início</Text>
        </TouchableOpacity>
      ) : null}
    </ScrollView>
  );
}

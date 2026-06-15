import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, TextInput, SafeAreaView } from 'react-native';

export default function App() {
  const [textoRedacao, setTextoRedacao] = useState('');

  const temasAnteriores = [
    { ano: 2025, tema: "Desafios da inteligência artificial na educação básica" },
    { ano: 2024, tema: "Caminhos para combater a desigualdade digital no Brasil" },
    { ano: 2023, tema: "Desafios para o enfrentamento da invisibilidade do trabalho de cuidado realizado pela mulher no Brasil" },
    { ano: 2022, tema: "Desafios para a valorização de comunidades e povos tradicionais no Brasil" },
  ];

  return (
    <SafeAreaView style={estilos.container}>
      <View style={estilos.cabecalho}>
        <Text style={estilos.tituloCabecalho}>Redação ENEM App</Text>
      </View>

      <ScrollView style={estilos.rolagemConteudo}>
        
        <View style={estilos.containerTela}>
          <View style={estilos.secaoDestaque}>
            <Text style={estilos.tituloDestaque}>Nota 1000!</Text>
            <Text style={estilos.subtituloDestaque}>O seu guia definitivo para a redação do ENEM.</Text>
          </View>
          
          <Text style={estilos.paragrafo}>
            A redação do ENEM exige a produção de um texto em prosa, do tipo dissertativo-argumentativo, sobre um tema de ordem social, científica, cultural ou política.
          </Text>

          <View style={estilos.containerEstatisticas}>
            <View style={estilos.caixaEstatistica}>
              <Text style={estilos.numeroEstatistica}>5</Text>
              <Text style={estilos.rotuloEstatistica}>Competências</Text>
            </View>
            <View style={estilos.caixaEstatistica}>
              <Text style={estilos.numeroEstatistica}>30</Text>
              <Text style={estilos.rotuloEstatistica}>Linhas Máx.</Text>
            </View>
          </View>
        </View>

        <View style={estilos.separador} />

        <View style={estilos.containerTela}>
          <Text style={estilos.tituloSecao}>Estrutura da Redação</Text>
          
          <View style={estilos.cartao}>
            <Text style={estilos.tituloCartao}>1. Introdução</Text>
            <Text style={estilos.textoCartao}>Apresente o tema e a sua tese (ponto de vista). Use repertório sociocultural logo de cara!</Text>
          </View>

          <View style={estilos.cartao}>
            <Text style={estilos.tituloCartao}>2. Desenvolvimento (D1 e D2)</Text>
            <Text style={estilos.textoCartao}>Argumente a favor da sua tese. Use um parágrafo para cada argumento principal. Prove o que você está dizendo.</Text>
          </View>

          <View style={estilos.cartao}>
            <Text style={estilos.tituloCartao}>3. Conclusão</Text>
            <Text style={estilos.textoCartao}>Retome a tese e apresente a Proposta de Intervenção (Quem vai fazer? O que vai fazer? Como? Para quê? E o detalhamento).</Text>
          </View>
        </View>

        <View style={estilos.separador} />

        <View style={estilos.containerTela}>
          <Text style={estilos.tituloSecao}>Temas das Edições Anteriores</Text>
          <Text style={estilos.paragrafo}>Estudar os temas passados ajuda a entender o padrão de cobrança do INEP.</Text>
          
          {temasAnteriores.map((item, index) => (
            <View key={index} style={estilos.itemTema}>
              <Text style={estilos.anoTema}>ENEM {item.ano}</Text>
              <Text style={estilos.textoTema}>{item.tema}</Text>
            </View>
          ))}
        </View>

        <View style={estilos.separador} />

        <View style={estilos.containerTela}>
          <Text style={estilos.tituloSecao}>Rascunho da Redação</Text>
          <Text style={estilos.paragrafo}>Digite seu texto abaixo para treinar.</Text>
          
          <TextInput
            style={estilos.areaTexto}
            multiline={true}
            numberOfLines={10}
            placeholder="Comece sua introdução aqui..."
            value={textoRedacao}
            onChangeText={setTextoRedacao}
            textAlignVertical="top"
          />
          
          <Text style={estilos.contagemCaracteres}>Caracteres: {textoRedacao.length}</Text>

          <TouchableOpacity 
            style={[estilos.botaoAcao, { backgroundColor: '#4CAF50', marginBottom: 40 }]} 
            onPress={() => alert('Redação salva (simulação)!')}
          >
            <Text style={estilos.textoBotaoAcao}>Salvar Rascunho</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  cabecalho: {
    backgroundColor: '#1E3A8A',
    paddingVertical: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tituloCabecalho: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  rolagemConteudo: {
    flex: 1,
  },
  containerTela: {
    padding: 20,
  },
  separador: {
    height: 2,
    backgroundColor: '#E5E7EB',
    marginHorizontal: 20,
    marginVertical: 10,
  },
  secaoDestaque: {
    backgroundColor: '#DBEAFE',
    padding: 30,
    borderRadius: 10,
    marginBottom: 20,
    alignItems: 'center',
  },
  tituloDestaque: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginBottom: 10,
  },
  subtituloDestaque: {
    fontSize: 16,
    color: '#3B82F6',
    textAlign: 'center',
  },
  paragrafo: {
    fontSize: 16,
    color: '#4B5563',
    lineHeight: 24,
    marginBottom: 20,
  },
  containerEstatisticas: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 30,
  },
  caixaEstatistica: {
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    width: '45%',
  },
  numeroEstatistica: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1D4ED8',
  },
  rotuloEstatistica: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 5,
  },
  botaoAcao: {
    backgroundColor: '#2563EB',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  textoBotaoAcao: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  tituloSecao: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 15,
  },
  cartao: {
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#3B82F6',
    elevation: 1,
  },
  tituloCartao: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 5,
  },
  textoCartao: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 20,
  },
  itemTema: {
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  anoTema: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#6B7280',
    marginBottom: 4,
  },
  textoTema: {
    fontSize: 16,
    color: '#1F2937',
  },
  areaTexto: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    padding: 15,
    fontSize: 16,
    minHeight: 200,
    marginBottom: 10,
  },
  contagemCaracteres: {
    textAlign: 'right',
    color: '#6B7280',
    marginBottom: 20,
  }
});
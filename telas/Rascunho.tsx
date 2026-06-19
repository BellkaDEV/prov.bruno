import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, SafeAreaView, Alert } from 'react-native';
import { estilos } from './estilosApp';

export default function Rascunho() {
  const [texto, setTexto] = useState('');

  return (
    <SafeAreaView style={estilos.container}>
      <ScrollView>
        <View style={estilos.containerTela}>
          <Text style={estilos.tituloSecao}>Rascunho da Redação</Text>
          <Text style={estilos.paragrafo}>Digite seu texto abaixo para treinar.</Text>
          
          <TextInput
            style={estilos.areaTexto}
            multiline={true}
            numberOfLines={10}
            placeholder="Comece sua introdução aqui..."
            value={texto}
            onChangeText={(t) => setTexto(t)}
            textAlignVertical="top"
          />
          
          <Text style={estilos.contagemCaracteres}>Caracteres: {texto.length}</Text>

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

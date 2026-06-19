/*Justificativa: Escolhemos o Bottom Tabs Navigation porque o app tem quatro seções principais que nao dependem de uma sequencia direta. Assim ele tambem nao vai perder seus rascunhos (na aba escrita por exemplo), nem ter que ficar usando botoes de voltar em excesso*/

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import Home from './telas/Home';

import Estrutura from './telas/Estrutura';

import Temas from './telas/Temas';

import Rascunho from './telas/Rascunho';

const Menu = createBottomTabNavigator();


export default function App() {
  return (
    <NavigationContainer>
      <Menu.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#1E3A8A' },
          headerTintColor: '#FFF',
          headerTitleAlign: 'center',
          tabBarActiveTintColor: '#1E3A8A',
          tabBarInactiveTintColor: '#6B7280',
          tabBarStyle: { height: 60, paddingBottom: 8 }
        }}
      >
        <Menu.Screen 
          name="Home" 
          component={Home} 
          options={{ title: 'Redação ENEM App', tabBarLabel: 'Início' }} 
        />
        <Menu.Screen 
          name="Estrutura" 
          component={Estrutura} 
          options={{ title: 'Dicas de Estrutura', tabBarLabel: 'Estrutura' }} 
        />
        <Menu.Screen 
          name="Temas" 
          component={Temas} 
          options={{ title: 'Temas Passados', tabBarLabel: 'Temas' }} 
        />
        <Menu.Screen 
          name="Rascunho" 
          component={Rascunho} 
          options={{ title: 'Seu Rascunho', tabBarLabel: 'Escrever' }} 
        />
      </Menu.Navigator>
    </NavigationContainer>
  );
}

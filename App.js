import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './components/HomeScreen';
import LogiApp from './components/LoginApp';
import MenuApp from './components/MenuApp';
import RegistroApp from './components/RegistroApp';
import GamesNumbers from './components/GamesNumbers';
import GamesFruit from './components/GamesFruit';
import GamesAnimals from './components/GamesAnimals';
import VocabularyColors from './components/VocabularyColors';
import AbecedarioApp from './components/AbecedarioApp';
import VocabularyAlto from './components/VocabularyAlto';
import ResetPasswordApp from './components/ResetPasswordApp';
import MenuAdulto from './components/MenuAdulto';
import InicioScreen from './components/InicioScreen';
import DialogoApp from './components/DialogoApp';
import PalabrasApp from './components/PalabrasApp';
import GrammarApp from './components/GrammarApp';

const Stack = createNativeStackNavigator();

function App () {
  return (
      <NavigationContainer>
      
        <Stack.Navigator initialRouteName="Login">
        
          <Stack.Screen name="Login"
            component={LogiApp}
            options={{ title: 'English Kids', headerStyle: {backgroundColor: ''}}}/>

          <Stack.Screen name="Registro"
            component={RegistroApp}
            options={{ title: 'REGISTRO'}}/>
            
          <Stack.Screen name="Home"
            component={HomeScreen}
            options={{ title:'HOME'}}/>

          <Stack.Screen name="Menu"
            component={MenuApp}
            options={{ title: 'MENU'}}/>

           <Stack.Screen name="GamesNumbers"
            component={GamesNumbers}
             options={{ title: 'GAMES'}}/>

             <Stack.Screen name="VocabularyColors"
             component={VocabularyColors}
             options={{ title: 'GAMES'}}/>

           <Stack.Screen name="GamesFruit"
           component={GamesFruit}
           options={{ title: 'Fruit Game' }}/>

          <Stack.Screen name="GamesAnimals"
          component={GamesAnimals}
          options={{ title: 'Animals Game' }}/>

          <Stack.Screen name="Abecedario"
            component={AbecedarioApp}
             options={{ title: 'GAMES'}}/>

          <Stack.Screen name="Password"
          component={ResetPasswordApp}/>

          <Stack.Screen name="VocabularyAlto"
          component={VocabularyAlto}
          options={{ title: 'Vocabulary'}}/>

          <Stack.Screen name="MainMenu"
          component={MenuAdulto}/>

          <Stack.Screen name="Inicio"
           component={InicioScreen}/>

          <Stack.Screen name="Dialogo"
         component={DialogoApp}/>

         <Stack.Screen name="Palabras"
          component={PalabrasApp}/>

         <Stack.Screen name="GrammarApp"
         component={GrammarApp}/>
         </Stack.Navigator>
      </NavigationContainer>
    );
}
export default App;


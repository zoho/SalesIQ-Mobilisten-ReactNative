import {registerRootComponent} from 'expo';

// Defines the Android background push task before the app renders (required by expo-task-manager).
import './scripts/pushBackground';
import App from './App';

// registerRootComponent calls AppRegistry.registerComponent('main', () => App) and sets up the
// environment for both `expo start` and a native build.
registerRootComponent(App);

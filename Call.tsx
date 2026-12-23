// Samtalet: först ringer det, sedan pratar man.
import { Text, TextInput } from 'react-native';
import { Button } from './src/Button';
import { styles } from './styles';
import type { Match } from './useMatch';

export function Call({ screen, setScreen, end, date, setDate }: Match) {
  // Inkommande samtal.
  if (screen === 'ringing') return <>
    <Text style={styles.title}>Sam ringer</Text>
    <Button label="Svara" onPress={() => setScreen('call')} />
    <Button label="Svara inte" onPress={() => end('Det bokade samtalet missades.')} />
  </>;

  // Pågående samtal (simulerat, inget ljud än).
  if (screen === 'call') return <>
    <Text style={styles.title}>I samtal med Sam</Text>
    <TextInput style={styles.input} value={date} onChangeText={setDate}
      placeholder="Var och när ses ni?" placeholderTextColor="#a58fc4" />
    <Button label="Skicka dejtförslag" disabled={!date.trim()} onPress={() => setScreen('done')} />
    <Button label="Lägg på och avsluta" onPress={() => end('Matchningen avslutades i samtalet.')} />
  </>;

  return null;
}

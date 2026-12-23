// Första skärmen: ni har matchat.
import { Text } from 'react-native';
import { Button } from '../Button';
import { styles } from '../styles';
import type { Match } from '../useMatch';

export function Start({ screen, setScreen }: Match) {
  if (screen !== 'match') return null; // visa inget om det inte är vår tur
  return <>
    <Text style={styles.title}>Du och Sam matchade</Text>
    <Button label="Föreslå tider" onPress={() => setScreen('propose')} />
  </>;
}

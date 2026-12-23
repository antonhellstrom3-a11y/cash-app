// Slutet: antingen en bokad dejt eller en förlorad matchning.
import { Text } from 'react-native';
import { Button } from '../Button';
import { styles } from '../styles';
import type { Match } from '../useMatch';

export function Result({ screen, date, reason, reset }: Match) {
  if (screen !== 'done' && screen !== 'over') return null;
  const success = screen === 'done'; // sant om det blev en dejt
  return <>
    <Text style={styles.title}>{success ? 'Dejten är bokad' : 'Matchningen är borta'}</Text>
    <Text style={styles.text}>{success ? `${date} (Sam har bekräftat, demo)` : reason}</Text>
    <Button label="Börja om" onPress={reset} />
  </>;
}

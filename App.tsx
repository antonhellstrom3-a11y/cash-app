// Appens startpunkt: hämtar logiken och väljer vilken skärm som visas.
import { ScrollView, Text } from 'react-native';
import { useMatch } from './src/useMatch';
import { styles } from './src/styles';
import { Start } from './src/screens/Start';
import { Booking } from './src/screens/Booking';
import { Call } from './src/screens/Call';
import { Result } from './src/screens/Result';

export default function App() {
  // All information om matchningen och alla händelser.
  const match = useMatch();
  const { screen, booked, clock } = match;

  return (
    // ScrollView gör att man kan scrolla på små telefoner.
    <ScrollView contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled">
      {/* Nedräkningen visas tills en tid är bokad eller matchningen är slut. */}
      {!booked && screen !== 'over' && <Text style={styles.clock}>{clock}</Text>}

      {/* Varje skärmfil visar sig bara när det är dess tur. */}
      <Start {...match} />
      <Booking {...match} />
      <Call {...match} />
      <Result {...match} />
    </ScrollView>
  );
}

// Appens startpunkt: hämtar logiken och väljer vilken skärm som visas.
import { useMatch } from './useMatch';
import { styles } from './styles';
import { Start } from './Start';
import { Booking } from './Booking';
import { Call } from './Call';
import { Result } from './Result';

// Web equivalents keep this screen usable without the react-native package.
const ScrollView = ({ children, contentContainerStyle }: any) => (
  <div style={contentContainerStyle}>{children}</div>
);
const Text = ({ children, style }: any) => <span style={style}>{children}</span>;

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

// Bokningen: föreslå tider, få svar och se den bokade tiden.
import { Text, TextInput } from 'react-native';
import { Button } from '../Button';
import { styles } from '../styles';
import { format } from '../time';
import type { Match } from '../useMatch';

export function Booking(m: Match) {
  // Steg 1: välj tider och skriv ett meddelande.
  if (m.screen === 'propose') return <>
    <Text style={styles.title}>När kan du prata?</Text>
    <Text style={styles.text}>Välj upp till tre tider.</Text>
    {/* En knapp för varje tid. */}
    {m.slots.map(d =>
      <Button key={d.getTime()} label={format(d)} selected={m.picked.includes(d)} onPress={() => m.toggle(d)} />)}
    {/* Meddelandefältet försvinner när meddelandet är skickat. */}
    {!m.messageSent &&
      <TextInput style={styles.input} value={m.message} onChangeText={m.setMessage} maxLength={150}
        placeholder="Ditt enda meddelande" placeholderTextColor="#a58fc4" />}
    <Button label="Skicka till Sam" disabled={!m.picked.length} onPress={m.send} />
  </>;

  // Steg 2: Sams svar (simulerat).
  if (m.screen === 'counter') return <>
    <Text style={styles.title}>Sams svar (demo)</Text>
    <Button label={`Sam accepterar ${format(m.picked[0])}`} onPress={() => m.book(m.picked[0])} />
    <Button label="Sam föreslår andra tider" onPress={m.counter} />
  </>;

  // Steg 3: tiden är bokad.
  if (m.screen === 'booked' && m.booked) return <>
    <Text style={styles.title}>Samtal bokat {format(m.booked)}</Text>
    <Button label="Ring nu (demo)" onPress={() => m.setScreen('ringing')} />
    {m.canRebook && <Button label="Boka om (en gång)" onPress={m.rebook} />}
  </>;

  return null; // ingen av bokningsskärmarna
}

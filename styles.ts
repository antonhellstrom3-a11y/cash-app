// Utseendet: färger, storlekar och avstånd på ett ställe.
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  page: { flexGrow: 1, justifyContent: 'center', gap: 14, padding: 24, backgroundColor: '#160826' }, // bakgrunden
  clock: { color: '#d8ff3e', fontSize: 52, fontWeight: '800', textAlign: 'center' }, // nedräkningen
  title: { color: '#fff', fontSize: 30, fontWeight: '800', textAlign: 'center' },    // rubriker
  text: { color: '#c9b3e6', fontSize: 16, textAlign: 'center' },                     // brödtext
  button: { backgroundColor: '#ff2e7e', borderRadius: 99, padding: 16 },            // vanlig knapp
  selected: { backgroundColor: '#d8ff3e' },                                         // vald tid
  label: { color: '#fff', fontWeight: '700', textAlign: 'center', fontSize: 16 },    // knapptext
  input: { color: '#fff', borderColor: '#ffffff55', borderWidth: 1, borderRadius: 16, padding: 14 }, // textfält
});

// En knapp som återanvänds på alla skärmar.
import { Pressable, Text } from 'react-native';
import { styles } from './styles';

type Props = {
  label: string;        // texten på knappen
  onPress: () => void;  // vad som händer vid tryck
  selected?: boolean;   // markerad (gul)
  disabled?: boolean;   // går inte att trycka på
};

export function Button({ label, onPress, selected, disabled }: Props) {
  return (
    <Pressable onPress={onPress} disabled={disabled}
      // Knappen bleknar när man trycker eller när den är avstängd.
      style={({ pressed }) => [styles.button, selected && styles.selected, (pressed || disabled) && { opacity: 0.5 }]}>
      <Text style={[styles.label, selected && { color: '#14031f' }]}>{label}</Text>
    </Pressable>
  );
}

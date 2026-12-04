import { Controller, type Control } from "react-hook-form";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { STATUS_COLORS } from "../constants/statusColors";
import { STATUSES } from "../constants/statuses";
import { COLORS, SPACING } from "../constants/theme";
import type { ApplicationFormValues } from "../schemas/applicationSchema";

type Props = {
  control : Control<ApplicationFormValues>;
  onValueChange? : () => void;
};

const StatusSelector = ({ control, onValueChange }: Props) => {
  return (<Controller 
  control = {control}
  name = "status" 
   render = {({field , fieldState}) => (
    <View style = {styles.wrapper}>
      <Text style={styles.label}>
            Status<Text style={styles.suffix}> *</Text>
      </Text>

      <View style = {styles.row} accessibilityRole="radiogroup">
        {STATUSES.map((status) => {
          const selected = field.value === status;
          const colors = STATUS_COLORS[status];
          return (
            <Pressable
             key = {status}
             onPress = {() => {
              field.onChange(status);
              onValueChange?.();
             }}
             accessibilityRole="radio"
             accessibilityLabel={status}
             accessibilityState={{ selected }}
             style={[styles.option,{ borderColor: colors.solid }, selected && { backgroundColor: colors.text, borderColor: colors.text }]}>
              <Text style={[styles.optionText, { color: selected ? COLORS.onPrimary : COLORS.textPrimary }]}>
                    {status}
              </Text>
            </Pressable>
          )
        })}
      </View>
    </View>
   )}
  />)
}

export default StatusSelector;

const styles = StyleSheet.create({
  wrapper: { gap: SPACING.sm },
  label: { fontSize: 15, fontWeight: "600", color: COLORS.textPrimary },
  suffix: { fontWeight: "400", color: COLORS.textSecondary },
  row: { flexDirection: "row", flexWrap: "wrap", gap: SPACING.sm },
  option: { paddingHorizontal: 14, paddingVertical: 10, borderRadius: 999, borderWidth: 1.5, backgroundColor: COLORS.surface },
  optionText: { fontSize: 15, fontWeight: "600" },
  error: { fontSize: 14, color: COLORS.danger, fontWeight: "500" },
});
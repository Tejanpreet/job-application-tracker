import { Pressable, StyleSheet, Text, View } from "react-native";
import { STATUS_COLORS } from "../constants/statusColors";
import { COLORS, RADIUS, SPACING } from "../constants/theme";
import type { Application } from "../types/application";
import StatusBadge  from "./StatusBadge";

type Props = {
  application : Application;
  onPress: () => void;
}

const ApplicationCard = ({ application, onPress }: Props) => {
  const {company , jobTitle , status , dateApplied} =  application;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${jobTitle} at ${company}, ${status}, applied ${dateApplied}. Tap to edit.`}
      style={({ pressed }) => [
        styles.card,
        { borderLeftColor: STATUS_COLORS[status].solid },
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.top}>
        <Text style={styles.company} numberOfLines={1}>{company}</Text>
        <StatusBadge status={status} />
      </View>
      <Text style={styles.title} numberOfLines={1}>{jobTitle}</Text>
      <Text style={styles.date}>Applied {dateApplied}</Text>
    </Pressable>
  );
};

export default ApplicationCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS,
    borderLeftWidth: 6,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.lg,
    gap: SPACING.xs,
  },
  pressed: { opacity: 0.7 },
  top: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: SPACING.sm },
  company: { flex: 1, fontSize: 17, fontWeight: "700", color: COLORS.textPrimary },
  title: { fontSize: 15, color: COLORS.textPrimary },
  date: { fontSize: 13, color: COLORS.textSecondary },
});


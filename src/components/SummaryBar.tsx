import { StyleSheet, Text, View } from "react-native";
import { STATUS_COLORS } from "../constants/statusColors";
import { STATUSES, type Status } from "../constants/statuses";
import { COLORS, RADIUS, SPACING } from "../constants/theme";

type props = {
  counts: Record<Status , number>;
  total : number
};

const SummaryBar = ({ counts, total } : props)  => {
  return (
    <View accessible accessibilityLabel={`${total} applications in total`} style={styles.wrapper}>
      <Text style={styles.total}>{total} {total === 1 ? "application" : "applications"}</Text>
      <View style={styles.row}>
        {STATUSES.map((status) => (
          <View
            key={status}
            style={[styles.box, { backgroundColor: STATUS_COLORS[status].background }]}
          >
            <Text style={[styles.count, { color: STATUS_COLORS[status].text }]}>{counts[status]}</Text>
            <Text style={[styles.label, { color: STATUS_COLORS[status].text }]}>{status}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

export default SummaryBar;

const styles = StyleSheet.create({
  wrapper: { gap: SPACING.sm },
  total: { fontSize: 16, fontWeight: "600", color: COLORS.textPrimary },
  row: { flexDirection: "row", gap: SPACING.sm },
  box: { flex: 1, alignItems: "center", paddingVertical: SPACING.md, borderRadius: RADIUS },
  count: { fontSize: 22, fontWeight: "700" },
  label: { fontSize: 12, fontWeight: "600" },
});
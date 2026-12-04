import { StyleSheet, Text, View } from "react-native";
import { STATUS_COLORS } from "../constants/statusColors";
import type { Status } from "../constants/statuses";

const StatusBadge = ({status} : {status: Status}) => {
  const colors = STATUS_COLORS[status];
  return (
    <View style={[styles.badge, { backgroundColor: colors.background }]}>
      <Text style={[styles.text, { color: colors.text }]}>{status}</Text>
    </View>
  );
};

export default StatusBadge;

const styles = StyleSheet.create({
  badge: { alignSelf: "flex-start", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
  text: { fontSize: 13, fontWeight: "600" },
});
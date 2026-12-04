import {StyleSheet , Text , View } from "react-native";
import {COLORS , SPACING} from "../constants/theme";

type Props = {title : string , message : string};

const EmptyState = ({title , message} : Props ) => {
  return (
    <View style={styles.box}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
} 

export default EmptyState;

const styles = StyleSheet.create({
  box: { alignItems: "center", paddingVertical: SPACING.xl * 2, paddingHorizontal: SPACING.xl, gap: SPACING.sm },
  title: { fontSize: 18, fontWeight: "700", color: COLORS.textPrimary, textAlign: "center" },
  message: { fontSize: 15, color: COLORS.textSecondary, textAlign: "center" },
});
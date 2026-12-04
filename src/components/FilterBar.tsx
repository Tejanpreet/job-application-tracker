import { Pressable, StyleSheet, Text, View } from "react-native";
import { STATUS_COLORS } from "../constants/statusColors";
import { FILTERS, type Filter } from "../constants/statuses";
import { COLORS, SPACING } from "../constants/theme";

type props = {
  selected : Filter;
  onSelect: (filter : Filter) => void
};

const FilterBar = ({selected , onSelect} : props) => {
   return  (
    <View style = {styles.row}>
      {FILTERS.map((filter) => {
        const isSelected = filter === selected ;
         // Outline uses the bright colour; the selected fill uses the dark one so white text stays readable.
        const outline = filter === "All" ? COLORS.primary : STATUS_COLORS[filter].solid;
        const fill = filter === "All" ? COLORS.primary : STATUS_COLORS[filter].text;

        return (
          <Pressable
           key = {filter}
           onPress = {() => onSelect(filter)}
           accessibilityRole="button"
           accessibilityLabel={`Show ${filter} applications`}
           accessibilityState= {{selected : isSelected}}
           style = {[
            styles.chip , 
            {borderColor : outline} , 
             isSelected && {backgroundColor : fill , borderColor : fill},
           ]}>
            <Text style={[styles.chipText, { color: isSelected ? COLORS.onPrimary : COLORS.textPrimary }]}>
              {filter}
            </Text>
          </Pressable>
        );
      })}
    </View>
   )
};

export default FilterBar;

const styles = StyleSheet.create({
  row: { flexDirection: "row", flexWrap: "wrap", gap: SPACING.sm },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 999, borderWidth: 1.5, backgroundColor: COLORS.surface },
  chipText: { fontSize: 14, fontWeight: "600" },
});
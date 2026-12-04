import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import ApplicationCard  from "../components/ApplicationCard";
import EmptyState  from "../components/EmptyState";
import FilterBar  from "../components/FilterBar";
import SummaryBar  from "../components/SummaryBar";
import type { Filter } from "../constants/statuses";
import { COLORS, RADIUS, SPACING } from "../constants/theme";
import {useApplication}  from "../context/ApplicationsContext";
import { countByStatus, filterByStatus, sortNewestFirst } from "../utils/applications";


const Home = () => {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const {applications , isLoading} = useApplication();
  const [filter , setFilter] = useState<Filter>("All");

  //  Counts always use the FULL list; only the visible rows use the filter.
  const counts = useMemo(() => countByStatus(applications) , [applications]);
  const visible = useMemo(
    () => sortNewestFirst(filterByStatus(applications , filter)),
    [applications , filter]
  );

  if(isLoading){
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  const emptyState = applications.length === 0 ? (
    <EmptyState
        title="No applications yet"
        message="Tap “Add application” below to record the first job you apply for."
      />
  ) : (
    <EmptyState
        title={`No ${filter} applications`}
        message="Choose another filter, or tap “All” to see everything."
      />
  );

  return (
    <View style = {styles.screen}>
      <FlatList
       data = {visible}
       keyExtractor = {(item) => item.id}
       contentContainerStyle = {styles.listContent}
       ItemSeparatorComponent={() =><View style={{ height: SPACING.md }} />}
       ListHeaderComponent={
        <View style={styles.header}>
            <SummaryBar counts={counts} total={applications.length} />
            <FilterBar selected={filter} onSelect={setFilter} />
        </View>
       }
       ListEmptyComponent={emptyState}
       renderItem = {({item}) => (
        <ApplicationCard
         application = {item}
         onPress = {() => router.push({ pathname: "../form" , params: {id : item.id}})}
         />
       )}
       />
      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, SPACING.lg) }]}>
        <Pressable
          onPress={() => router.push("../form")}
          accessibilityRole="button"
          accessibilityLabel="Add a new job application"
          style={({ pressed }) => [styles.addButton, pressed && { opacity: 0.8 }]}
        >
          <Text style={styles.addText}>Add application</Text>
        </Pressable>
      </View>
    </View>
  );
}

export default Home;

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background },
  centered: { flex: 1, alignItems: "center", justifyContent: "center" },
  listContent: { padding: SPACING.lg, paddingBottom: SPACING.xl },
  header: { gap: SPACING.lg, marginBottom: SPACING.lg },
  footer: { paddingHorizontal: SPACING.lg, paddingTop: SPACING.md, backgroundColor: COLORS.surface, borderTopWidth: 1, borderTopColor: COLORS.border },
  addButton: { backgroundColor: COLORS.primary, borderRadius: RADIUS, paddingVertical: 14, alignItems: "center" },
  addText: { color: COLORS.onPrimary, fontSize: 16, fontWeight: "700" },
});
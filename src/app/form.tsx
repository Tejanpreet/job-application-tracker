import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";
import  ApplicationForm  from "../components/ApplicationForm";
import EmptyState  from "../components/EmptyState";
import { EMPTY_FORM_VALUES } from "../constants/formDefaults";
import { COLORS, RADIUS, SPACING } from "../constants/theme";
import { useApplication } from "../context/ApplicationsContext";
import { confirmDelete } from "../utils/confirmDelete";

const FormScreen = () => {
  const router = useRouter();
   // An "id" in the address means EDIT; no id means ADD.

   const {id} = useLocalSearchParams<{id?: string}>();
   const { isLoading, getApplication, addApplication, updateApplication, removeApplication } = useApplication();

   // Back if there is somewhere to go back to (e.g. not after a web refresh on this page).
  const leave = () => (router.canGoBack() ? router.back() : router.replace("/"));
  
  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  const existing = id ? getApplication(id) : undefined;

  //The link points at an application that no longer exists (deleted, or a bad id).

  if (id && !existing) {
    return (
      <View style={styles.centered}>
        <EmptyState title="Application not found" message="It may have been deleted." />
        <Pressable onPress={leave} accessibilityRole="button" style={styles.backButton}>
          <Text style={styles.backText}>Back to the list</Text>
        </Pressable>
      </View>
    );
  }

  if (existing) {
    // Split the id off: the form only knows about the fields the user can edit.
    const { id: savedId, ...initialValues } = existing;
    return (
      <>
        <Stack.Screen options={{ title: "Edit application" }} />
        <ApplicationForm
          key={savedId}
          initialValues={initialValues}
          submitLabel="Save changes"
          onSubmit={(values) => {
            updateApplication(savedId, values);
            leave();
          }}
          footer={
            <Pressable
              onPress={() =>
                confirmDelete(() => {
                  removeApplication(savedId);
                  leave();
                })
              }
              accessibilityRole="button"
              accessibilityLabel="Delete this application"
              style={({ pressed }) => [styles.deleteButton, pressed && { opacity: 0.7 }]}
            >
              <Text style={styles.deleteText}>Delete application</Text>
            </Pressable>
          }
        />
      </>
    );
  }

    return (
    <>
      <Stack.Screen options={{ title: "Add application" }} />
      <ApplicationForm
        key="new"
        initialValues={EMPTY_FORM_VALUES}
        submitLabel="Save application"
        onSubmit={(values) => {
          addApplication(values);
          leave();
        }}
      />
    </>
  );
}

export default FormScreen;

const styles = StyleSheet.create({
  centered: { flex: 1, alignItems: "center", justifyContent: "center", gap: SPACING.lg, padding: SPACING.xl },
  backButton: { backgroundColor: COLORS.primary, borderRadius: RADIUS, paddingVertical: 12, paddingHorizontal: SPACING.xl },
  backText: { color: COLORS.onPrimary, fontSize: 16, fontWeight: "700" },
  deleteButton: {
    borderRadius: RADIUS, borderWidth: 2, borderColor: COLORS.dangerBorder,
    paddingVertical: 14, alignItems: "center", backgroundColor: COLORS.surface,
  },
  deleteText: { color: COLORS.danger, fontSize: 16, fontWeight: "700" },
});

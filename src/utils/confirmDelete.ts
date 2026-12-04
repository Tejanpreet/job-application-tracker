import { Alert, Platform } from "react-native";

/**
 * Ask before deleting. Phones get the native Alert from the brief.
 * Alert.alert does nothing on web, so web falls back to the browser's confirm box.
 */
export const confirmDelete = (onConfirm: () => void): void => {
  if (Platform.OS === "web") {
    if (globalThis.confirm("Delete application?\nThis cannot be undone.")) onConfirm();
    return;
  }
  Alert.alert("Delete application?", "This cannot be undone.", [
    { text: "Cancel", style: "cancel" },
    { text: "Delete", style: "destructive", onPress: onConfirm },
  ]);
}
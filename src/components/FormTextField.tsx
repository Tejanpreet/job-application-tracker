import type { ReactNode } from "react";
import { Controller, type Control } from "react-hook-form";
import { StyleSheet, Text, TextInput, View, type TextInputProps } from "react-native";
import { COLORS, RADIUS, SPACING } from "../constants/theme";
import type { ApplicationFormValues } from "../schemas/applicationSchema";

export type TextFieldName = Exclude< keyof ApplicationFormValues , "status">;

type Props = Omit<TextInputProps , "Value" | "onChangeText" | "onBlur" | "style"> & {
  control: Control<ApplicationFormValues>;
  name: TextFieldName;
  label: string;
  optional?: boolean;
  hint?: string;
  labelAction?: ReactNode;

  // Runs after the value changes, so the form can re-check fields that depend on this one. 
  onValueChange ?: () => void;

  // Reports where this field sits, so the form can scroll to the first error.
  onFieldLayout ?: (name: TextFieldName , y:number) => void;
};

const FormTextField = ({
  control, name, label, optional, hint, labelAction, onValueChange, onFieldLayout, ...inputProps
}: Props) => {
  return (
    <Controller 
     control = {control}
     name = {name}
     render = {({field , fieldState}) => {
      const message = fieldState.error?.message;
      return (<View style = {styles.wrapper } onLayout = {(e) => onFieldLayout?.(name ,  e.nativeEvent.layout.y)}>
          <View style={styles.labelRow}>
             <Text style={styles.label}>
                {label}
                <Text style={styles.suffix}>{optional ? " (optional)" : " *"}</Text>
              </Text>
              {labelAction}
          </View>
          <TextInput
            {...inputProps}
            value = {field.value}
            onChangeText={(text) => {
                field.onChange(text);
                onValueChange?.();
              }}
              onBlur={field.onBlur}
              accessibilityLabel={label}
              placeholderTextColor={COLORS.placeholder}
              style={[
                styles.input,
                inputProps.multiline && styles.multiline,
                message ? styles.inputError : null,
              ]}
             />

             {message ? (
              <Text style={styles.error} accessibilityRole="alert">{message}</Text>
             ) : hint ? (
              <Text style={styles.hint}>{hint}</Text>
            ) : null}
      </View>)
     }}/>
  )
}

export default FormTextField;

const styles = StyleSheet.create({
  wrapper: { gap: SPACING.xs },
  labelRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  label: { fontSize: 15, fontWeight: "600", color: COLORS.textPrimary },
  suffix: { fontWeight: "400", color: COLORS.textSecondary },
  input: {
    backgroundColor: COLORS.surface,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADIUS,
    paddingHorizontal: SPACING.md,
    paddingVertical: 12,
    fontSize: 16,
    color: COLORS.textPrimary,
  },
  multiline: { minHeight: 100, textAlignVertical: "top" },
  inputError: { borderColor: COLORS.dangerBorder, borderWidth: 2, backgroundColor: COLORS.dangerBackground },
  error: { fontSize: 14, color: COLORS.danger, fontWeight: "500" },
  hint: { fontSize: 13, color: COLORS.textSecondary },
});
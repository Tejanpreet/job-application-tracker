import { zodResolver } from "@hookform/resolvers/zod";
import { useHeaderHeight } from "expo-router/react-navigation";
import { useRef , type ReactNode } from "react";
import { useForm, useWatch, type FieldErrors } from "react-hook-form";
import { KeyboardAvoidingView, Pressable, ScrollView, StyleSheet, Text, type ScrollViewInstance } from "react-native";
import { COLORS, RADIUS, SPACING } from "../constants/theme";
import { applicationSchema, type ApplicationFormValues } from "../schemas/applicationSchema";
import { getTodayDate } from "@/utils/dates";
import FormTextField, {type TextFieldName } from "./FormTextField";
import StatusSelector  from "./StatusSelector";

type Props = {
  initialValues: ApplicationFormValues;
  submitLabel: string;
  onSubmit: (values: ApplicationFormValues) => void;
  // extra content under the save button (the Delete button , in edit mode)
  footer?: ReactNode;
};

type FieldName = keyof ApplicationFormValues;

// Top-to-bottom order of the form: used to find the first field with an error.

const FIELD_ORDER: FieldName[] = [
  "company", "jobTitle", "location", "dateApplied", "status", "salaryMin",
  "salaryMax", "interviewDate", "offerAmount", "contactEmail", "notes",
];

const ApplicationForm = ({initialValues , submitLabel , onSubmit , footer} : Props) => {
  const headerHeight = useHeaderHeight();
  const scrollRef = useRef<ScrollViewInstance>(null);
  const fieldY = useRef<Partial<Record<FieldName, number>>>({});
  const alreadySubmitted = useRef(false);

  const {control, handleSubmit, trigger, setValue,
  formState: { errors, isSubmitted, touchedFields },
  } = useForm<ApplicationFormValues>({
    resolver: zodResolver(applicationSchema),
    defaultValues: initialValues,
    mode: "onTouched",        // first check when the user leaves a field, then on every change
    shouldFocusError: false,  // we scroll to the first error ourselves
  });

  const status = useWatch({ control, name: "status" });
  const notes = useWatch({ control, name: "notes" });

  // A status-only field is hidden unless it is the right status, OR it is
  // currently blocking the save (so the user can always see why).

  const showInterviewDate = status === "Interview" || Boolean(errors.interviewDate);
  const showOfferAmount = status === "Offer" || Boolean(errors.offerAmount);

  // Re-check fields whose rules read another field, but only once the user has met them.

  const revalidate = (...names : FieldName[]) => {
    const due = names.filter((name) => isSubmitted || touchedFields[name])
    if (due.length > 0){ void trigger(due) };
  };

  const reportY = (name : TextFieldName , y : number) => {
    fieldY.current[name] = y;
  };

  const scrollToFirstError = (formErrors: FieldErrors<ApplicationFormValues>) => {
    const first = FIELD_ORDER.find((name) => formErrors[name]);
    if (!first) return;
    // Wait a moment so a hidden field that just appeared has been measured.
    setTimeout(() => {
      const y = fieldY.current[first];
      if (y !== undefined) {
        scrollRef.current?.scrollTo({ y: Math.max(y - SPACING.lg, 0), animated: true });
      }
    }, 100);
  }; 

  const submit = handleSubmit((values) => {
    if (alreadySubmitted.current) return; // a double tap must not save twice
    alreadySubmitted.current = true;
    onSubmit(values);
  }, scrollToFirstError);

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <KeyboardAvoidingView style = {styles.flex} behavior = "padding" keyboardVerticalOffset={headerHeight}>
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag">

       <FormTextField
        control = {control} name = "company" label ="company"
        placeholder = "e.g Shopify" autoCapitalize= "words" onFieldLayout={reportY}/> 

         <FormTextField
          control={control} name="jobTitle" label="Job title"
          placeholder="e.g. Junior Developer" autoCapitalize="words" onFieldLayout={reportY}
        />

         <FormTextField
          control={control} name="location" label="Location"
          placeholder="A city, or Remote" autoCapitalize="words" onFieldLayout={reportY}
        />

        <FormTextField
          control={control} name="dateApplied" label="Date applied"
          placeholder="YYYY-MM-DD" keyboardType="numbers-and-punctuation" maxLength={10}
          onFieldLayout={reportY}
          onValueChange={() => revalidate("interviewDate")}
          labelAction={
            <Pressable
              onPress={() => {
                setValue("dateApplied", getTodayDate() , { shouldValidate: true, shouldTouch: true, shouldDirty: true });
                revalidate("interviewDate");
              }}
              accessibilityRole="button"
              accessibilityLabel="Use today's date"
              hitSlop={8}
            >
              <Text style={styles.link}>Use today</Text>
            </Pressable>
          }
        />

        <StatusSelector control={control} onValueChange={() => revalidate("interviewDate", "offerAmount")} />

        {showInterviewDate ? (
          <FormTextField
            control={control} name="interviewDate" label="Interview date"
            placeholder="YYYY-MM-DD" keyboardType="numbers-and-punctuation" maxLength={10}
            hint="Required while the status is Interview" onFieldLayout={reportY}
          />
        ) : null}

        {showOfferAmount ? (
          <FormTextField
            control={control} name="offerAmount" label="Offer amount"
            placeholder="e.g. 72000" keyboardType="numeric"
            hint="Whole number, required while the status is Offer" onFieldLayout={reportY}
          />
        ) : null}

         <FormTextField
          control={control} name="salaryMin" label="Salary minimum" optional
          placeholder="e.g. 60000" keyboardType="numeric" onFieldLayout={reportY}
          onValueChange={() => revalidate("salaryMax")}
        />
        <FormTextField
          control={control} name="salaryMax" label="Salary maximum" optional
          placeholder="e.g. 80000" keyboardType="numeric" onFieldLayout={reportY}
        />
        <FormTextField
          control={control} name="contactEmail" label="Contact email" optional
          placeholder="name@example.com" keyboardType="email-address"
          autoCapitalize="none" autoCorrect={false} onFieldLayout={reportY}
        />
        <FormTextField
          control={control} name="notes" label="Notes" optional
          placeholder="Anything worth remembering" multiline numberOfLines={4}
          hint={`${notes.length} / 500 characters`} onFieldLayout={reportY}
        />

        {isSubmitted && hasErrors ? (
          <Text style={styles.summary} accessibilityRole="alert">
            Some fields need attention. They are highlighted in red above.
          </Text>
        ) : null}

        <Pressable
        onPress = {() =>  void submit()}
        accessibilityRole= "button"
        accessibilityLabel={submitLabel}
        style={({ pressed }) => [styles.submit, pressed && { opacity: 0.8 }]}
        >
          <Text style={styles.submitText}>{submitLabel}</Text>
        </Pressable>

        {footer}
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

export default ApplicationForm;

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: SPACING.lg, gap: SPACING.lg, paddingBottom: SPACING.xl * 2 },
  link: { fontSize: 15, fontWeight: "600", color: COLORS.primary },
  summary: { fontSize: 14, color: COLORS.danger, fontWeight: "600" },
  submit: { backgroundColor: COLORS.primary, borderRadius: RADIUS, paddingVertical: 14, alignItems: "center" },
  submitText: { color: COLORS.onPrimary, fontSize: 16, fontWeight: "700" },
});

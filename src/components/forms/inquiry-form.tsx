"use client";

import { useEffect, useId } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { site } from "@/config/site";
import { Field, fieldProps, Input, Select, Textarea } from "@/components/forms/field";
import { FormSent } from "@/components/forms/form-sent";
import { Button } from "@/components/ui/button";
import { FormError } from "@/components/forms/form-error";
import { useToday } from "@/hooks/use-today";
import { formatDay } from "@/lib/dates";
import { SUBMIT_ERROR, submitForm, type FormName } from "@/lib/forms";
import { mailto } from "@/lib/utils";
import { inquirySchema, type InquiryValues } from "@/lib/validation";

type InquiryFormProps = {
  form: FormName;
  /** Subject of the prepared email. */
  subject: string;
  choiceLabel: string;
  /** With a single choice the field is left out. */
  choices: string[];
  /** A choice made elsewhere on the page. A new object applies it again. */
  picked?: { choice: string };
  times?: string[];
  submitLabel: string;
};

/** Request form shared by the restaurant, the spa and the experiences. */
export function InquiryForm({ form, subject, choiceLabel, choices, picked, times, submitLabel }: InquiryFormProps) {
  const today = useToday();
  const formId = useId();
  const {
    register,
    handleSubmit,
    reset,
    setError,
    getValues,
    setValue,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<InquiryValues>({
    resolver: zodResolver(inquirySchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      choice: choices.length === 1 ? choices[0]! : "",
      date: "",
      time: "",
      guests: 2,
      notes: "",
    },
  });

  useEffect(() => {
    if (picked) setValue("choice", picked.choice, { shouldValidate: true });
  }, [picked, setValue]);

  const id = (name: keyof InquiryValues) => `${formId}-${name}`;
  const field = (name: keyof InquiryValues) => fieldProps(id(name), errors[name]?.message);

  if (isSubmitSuccessful) {
    const values = getValues();
    const lines = [
      `${choiceLabel}: ${values.choice}`,
      `Date: ${formatDay(values.date)}${values.time ? `, ${values.time}` : ""}`,
      `Guests: ${values.guests}`,
      values.notes && `Notes: ${values.notes}`,
      "",
      values.name,
      values.email,
    ].filter((line) => typeof line === "string");
    return (
      <FormSent
        title="Your request is ready"
        mailHref={mailto(site.contact.email, subject, lines.join("\n"))}
        onEdit={() => reset(values)}
      >
        <p>
          {values.choice}, {formatDay(values.date)}
          {values.time && ` at ${values.time}`}, for {values.guests}.
        </p>
        <p className="mt-3">This website is a demonstration, so nothing has been sent and nothing is reserved.</p>
      </FormSent>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(async (values) => {
        try {
          await submitForm(form, values);
        } catch {
          setError("root", { message: SUBMIT_ERROR });
        }
      })}
    >
      <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
        <Field id={id("name")} label="Name" error={errors.name?.message}>
          <Input autoComplete="name" {...field("name")} {...register("name")} />
        </Field>
        <Field id={id("email")} label="Email address" error={errors.email?.message}>
          <Input type="email" inputMode="email" autoComplete="email" {...field("email")} {...register("email")} />
        </Field>
        {choices.length > 1 && (
          <Field
            id={id("choice")}
            label={choiceLabel}
            error={errors.choice?.message}
            className={times ? undefined : "sm:col-span-2"}
          >
            <Select {...field("choice")} {...register("choice")}>
              <option value="">Choose one</option>
              {choices.map((choice) => (
                <option key={choice} value={choice}>
                  {choice}
                </option>
              ))}
            </Select>
          </Field>
        )}
        <Field id={id("guests")} label="Guests" error={errors.guests?.message}>
          <Input
            type="number"
            inputMode="numeric"
            min={1}
            max={20}
            {...field("guests")}
            {...register("guests", { valueAsNumber: true })}
          />
        </Field>
        <Field id={id("date")} label="Date" error={errors.date?.message}>
          <Input type="date" min={today ?? undefined} {...field("date")} {...register("date")} />
        </Field>
        {times && (
          <Field id={id("time")} label="Time">
            <Select {...field("time")} {...register("time")}>
              <option value="">Any time</option>
              {times.map((time) => (
                <option key={time} value={time}>
                  {time}
                </option>
              ))}
            </Select>
          </Field>
        )}
        <Field id={id("notes")} label="Notes" optional error={errors.notes?.message} className="sm:col-span-2">
          <Textarea rows={3} {...field("notes")} {...register("notes")} />
        </Field>
      </div>
      <FormError message={errors.root?.message} />
      <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Checking" : submitLabel}
        </Button>
        <p className="text-sm text-taupe-text">Demo form: nothing is stored or sent.</p>
      </div>
    </form>
  );
}

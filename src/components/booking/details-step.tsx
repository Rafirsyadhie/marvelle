"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { GuestDetails } from "@/types";
import { StepHeading } from "@/components/booking/step-heading";
import { Field, fieldProps, Input, Select, Textarea } from "@/components/forms/field";
import { Button } from "@/components/ui/button";
import { countries } from "@/data/countries";
import { guestSchema, type GuestValues } from "@/lib/validation";

const blank: GuestDetails = { firstName: "", lastName: "", email: "", phone: "", country: "", requests: "" };

type DetailsStepProps = {
  guest: GuestDetails | null;
  /** Called while the form is being filled in, so a reload does not lose it. */
  onDraft: (values: GuestDetails) => void;
  onSubmit: (values: GuestDetails) => void;
  onBack: () => void;
};

export function DetailsStep({ guest, onDraft, onSubmit, onBack }: DetailsStepProps) {
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<GuestValues>({ resolver: zodResolver(guestSchema), defaultValues: guest ?? blank, mode: "onTouched" });

  const field = (name: keyof GuestValues, hint?: string) => ({
    ...fieldProps(`guest-${name}`, errors[name]?.message, hint),
    ...register(name),
  });

  return (
    <section aria-label="Your details">
      <StepHeading title="Who is the reservation for?">
        <p>
          Used for this demonstration only. What you type stays in this browser tab and is cleared when you close it, so
          made-up details are welcome.
        </p>
      </StepHeading>
      <form noValidate onSubmit={handleSubmit(onSubmit)} onBlur={() => onDraft(getValues())}>
        <div className="grid gap-x-6 gap-y-6 sm:grid-cols-2">
          <Field id="guest-firstName" label="First name" error={errors.firstName?.message}>
            <Input autoComplete="given-name" {...field("firstName")} />
          </Field>
          <Field id="guest-lastName" label="Last name" error={errors.lastName?.message}>
            <Input autoComplete="family-name" {...field("lastName")} />
          </Field>
          <Field id="guest-email" label="Email address" error={errors.email?.message}>
            <Input
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="name@example.com"
              {...field("email")}
            />
          </Field>
          <Field id="guest-phone" label="Phone" error={errors.phone?.message} hint="With country code, such as +62">
            <Input type="tel" autoComplete="tel" {...field("phone", "hint")} />
          </Field>
          <Field
            id="guest-country"
            label="Country of residence"
            error={errors.country?.message}
            className="sm:col-span-2"
          >
            <Select autoComplete="country-name" {...field("country")}>
              <option value="">Choose a country</option>
              {countries.map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </Select>
          </Field>
          <Field
            id="guest-requests"
            label="Special requests"
            optional
            error={errors.requests?.message}
            hint="Allergies, arrival time, a cot, a birthday"
            className="sm:col-span-2"
          >
            <Textarea {...field("requests", "hint")} />
          </Field>
        </div>
        <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
          <Button variant="outline" onClick={onBack}>
            Back to rooms
          </Button>
          <Button type="submit">Review the reservation</Button>
        </div>
      </form>
    </section>
  );
}

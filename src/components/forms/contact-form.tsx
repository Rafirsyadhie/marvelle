"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { site } from "@/config/site";
import { Field, fieldProps, Input, Textarea } from "@/components/forms/field";
import { FormError } from "@/components/forms/form-error";
import { FormSent } from "@/components/forms/form-sent";
import { Button } from "@/components/ui/button";
import { SUBMIT_ERROR, submitForm } from "@/lib/forms";
import { mailto } from "@/lib/utils";
import { contactSchema, type ContactValues } from "@/lib/validation";

export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    getValues,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });
  const field = (name: keyof ContactValues) => fieldProps(`contact-${name}`, errors[name]?.message);

  if (isSubmitSuccessful) {
    const values = getValues();
    return (
      <FormSent
        title="Your message is ready"
        mailHref={mailto(site.contact.email, values.subject, `${values.message}\n\n${values.name}\n${values.email}`)}
        onEdit={() => reset(values)}
      >
        <p>
          Thank you, {values.name}. This website is a demonstration, so your message has not been sent and nobody will
          receive it.
        </p>
      </FormSent>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(async (values) => {
        try {
          await submitForm("contact", values);
        } catch {
          setError("root", { message: SUBMIT_ERROR });
        }
      })}
    >
      <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
        <Field id="contact-name" label="Name" error={errors.name?.message}>
          <Input autoComplete="name" {...field("name")} {...register("name")} />
        </Field>
        <Field id="contact-email" label="Email address" error={errors.email?.message}>
          <Input type="email" inputMode="email" autoComplete="email" {...field("email")} {...register("email")} />
        </Field>
        <Field id="contact-subject" label="Subject" error={errors.subject?.message} className="sm:col-span-2">
          <Input {...field("subject")} {...register("subject")} />
        </Field>
        <Field id="contact-message" label="Message" error={errors.message?.message} className="sm:col-span-2">
          <Textarea rows={6} {...field("message")} {...register("message")} />
        </Field>
      </div>
      <FormError message={errors.root?.message} />
      <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Checking" : "Prepare my message"}
        </Button>
        <p className="text-sm text-taupe-text">Demo form: nothing is stored or sent.</p>
      </div>
    </form>
  );
}

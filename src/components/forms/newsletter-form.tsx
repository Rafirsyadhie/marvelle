"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Field, fieldProps, Input } from "@/components/forms/field";
import { Button } from "@/components/ui/button";
import { FormError } from "@/components/forms/form-error";
import { SUBMIT_ERROR, submitForm } from "@/lib/forms";
import { newsletterSchema, type NewsletterValues } from "@/lib/validation";

export function NewsletterForm() {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<NewsletterValues>({ resolver: zodResolver(newsletterSchema), defaultValues: { email: "" } });

  const onSubmit = handleSubmit(async (values) => {
    try {
      await submitForm("newsletter", values);
    } catch {
      setError("root", { message: SUBMIT_ERROR });
    }
  });

  if (isSubmitSuccessful) {
    return (
      <div role="status" className="max-w-md border-t border-line pt-5">
        <p className="display-small">That address looks right.</p>
        <p className="mt-2 text-taupe-text">
          This is a demonstration, so it was not saved and nobody has been subscribed.
        </p>
        <button type="button" onClick={() => reset()} className="link-line mt-3 py-1.5 font-medium">
          Try another address
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="max-w-md">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <Field id="newsletter-email" label="Email address" error={errors.email?.message} className="flex-1">
          <Input
            {...fieldProps("newsletter-email", errors.email?.message)}
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="name@example.com"
            {...register("email")}
          />
        </Field>
        <Button type="submit" disabled={isSubmitting} className="sm:mt-[1.8125rem]">
          {isSubmitting ? "Checking" : "Sign up"}
        </Button>
      </div>
      <FormError message={errors.root?.message} />
      <p className="mt-3 text-sm text-taupe-text">Demo form: nothing is stored or sent.</p>
    </form>
  );
}

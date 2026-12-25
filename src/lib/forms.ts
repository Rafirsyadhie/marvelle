/**
 * The one place forms are "submitted".
 *
 * The template has no server, so nothing leaves the browser: this waits a
 * moment and returns. Without a connection it throws, as a real request would,
 * and the forms show their error message. To connect a real service (Formspree, Basin, your own
 * endpoint), send `payload` from here, throw when the request fails, and
 * update the confirmation texts in src/components/forms.
 */
export type FormName = "contact" | "newsletter" | "dining" | "wellness" | "experience";

export async function submitForm(form: FormName, payload: Record<string, unknown>): Promise<void> {
  void form;
  void payload;
  await new Promise((resolve) => setTimeout(resolve, 600));
  if (!navigator.onLine) throw new Error("offline");
}

/** Shown above the button when `submitForm` throws. The answers stay in the form. */
export const SUBMIT_ERROR = "This did not go through. Please check your connection and try again.";

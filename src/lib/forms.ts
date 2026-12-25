/**
 * The one place forms are "submitted".
 *
 * The template has no server, so nothing leaves the browser: this waits a
 * moment and returns. To connect a real service (Formspree, Basin, your own
 * endpoint), send `payload` from here, throw when the request fails, and
 * update the confirmation texts in src/components/forms.
 */
export type FormName = "contact" | "newsletter" | "dining" | "wellness" | "experience";

export async function submitForm(form: FormName, payload: Record<string, unknown>): Promise<void> {
  void form;
  void payload;
  await new Promise((resolve) => setTimeout(resolve, 600));
}

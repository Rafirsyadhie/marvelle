/** Message for a form that could not be submitted. Renders an empty live region until there is one. */
export function FormError({ message }: { message?: string }) {
  return (
    <div role="alert">
      {message && <p className="mt-5 border-t border-alert pt-3 font-medium text-alert">{message}</p>}
    </div>
  );
}

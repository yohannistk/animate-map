export function FormError({
  id,
  message,
}: {
  id: string;
  message?: string;
}) {
  if (!message) return null;

  return (
    <p
      id={id}
      role="alert"
      className="font-body text-[13px] leading-[18px] text-danger"
    >
      {message}
    </p>
  );
}

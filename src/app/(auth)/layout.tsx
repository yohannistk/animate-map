export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-paper px-6 py-12 font-body text-ink antialiased">
      {children}
    </div>
  );
}

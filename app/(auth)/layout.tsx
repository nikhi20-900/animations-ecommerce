// Auth layout — minimal chrome for login/register pages (no navbar/footer)
export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}

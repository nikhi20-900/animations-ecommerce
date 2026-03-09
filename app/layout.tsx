import type { Metadata } from 'next'
import './globals.css'
import ClientLayout from '@/components/providers/ClientLayout'

export const metadata: Metadata = {
    title: 'LUMEN | Premium Animated Footwear',
    description: 'Future-forward footwear for the modern explorer.',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en" className="dark" suppressHydrationWarning>
            <body className="font-sans bg-background text-text antialiased selection:bg-primary/30 min-h-screen flex flex-col" suppressHydrationWarning>
                <ClientLayout>
                    {children}
                </ClientLayout>
            </body>
        </html>
    )
}

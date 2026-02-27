import React from 'react';
import './globals.css';

export const metadata = {
    title: 'The FTHB Wealth-Builder Academy',
    description: 'Institutional-grade home buying education',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="es">
            <body className="bg-[#0b1120] min-h-screen text-slate-300 antialiased">
                {children}
            </body>
        </html>
    );
}

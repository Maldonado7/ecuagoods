import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'EcuaGoods - Authentic Ecuadorian Products',
  description: 'Premium cacao, handwoven crafts, and artisan goods — sourced directly from Ecuadorian families.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

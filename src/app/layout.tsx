import { type Metadata } from 'next'

import { Providers } from '@/app/providers'
import { Layout } from '@/components/Layout'

import '@/styles/tailwind.css'
import { getAge } from '@/lib/getAge'

export const metadata: Metadata = {
  title: {
    template: '%s - Maxime Duprat',
    default:
      'Maxime Duprat - Réalisateur, monteur, et technicien de l’image et de la lumière',
  },
  description: `Je m’appelle Maxime Duprat, j’ai ${getAge()} ans et je rêve de Cinéma !`,
  alternates: {
    types: {
      'application/rss+xml': `${process.env.NEXT_PUBLIC_SITE_URL}/feed.xml`,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="flex h-full bg-zinc-50 dark:bg-black">
        <Providers>
          <div className="flex w-full">
            <Layout>{children}</Layout>
          </div>
        </Providers>
      </body>
    </html>
  )
}

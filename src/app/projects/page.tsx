import { type Metadata } from 'next'
import Image from 'next/image'

import { Card } from '@/components/Card'
import { SimpleLayout } from '@/components/SimpleLayout'
import LogoYoutube from '@/images/logos/youtube.svg'

import Begins1 from '@/images/photos/begins-1.jpg'
import Begins2 from '@/images/photos/begins-2.jpg'
import Begins3 from '@/images/photos/begins-3.jpg'
import Begins4 from '@/images/photos/begins-4.jpg'
import Begins5 from '@/images/photos/begins-5.jpg'

import CQVPLA1 from '@/images/photos/CQVPLA-1.jpg'
import CQVPLA2 from '@/images/photos/CQVPLA-2.jpg'
import CQVPLA3 from '@/images/photos/CQVPLA-3.jpg'
import CQVPLA4 from '@/images/photos/CQVPLA-4.jpg'
import CQVPLA5 from '@/images/photos/CQVPLA-5.jpg'

import CarpeDiem1 from '@/images/photos/carpe-diem-1.jpg'
import CarpeDiem2 from '@/images/photos/carpe-diem-2.jpg'
import CarpeDiem3 from '@/images/photos/carpe-diem-3.jpg'
import CarpeDiem4 from '@/images/photos/carpe-diem-4.jpg'
import CarpeDiem5 from '@/images/photos/carpe-diem-5.jpg'
import CarpeDiem6 from '@/images/photos/carpe-diem-6.jpg'
import CarpeDiem7 from '@/images/photos/carpe-diem-7.jpg'
import CarpeDiem8 from '@/images/photos/carpe-diem-8.jpg'
import CarpeDiem9 from '@/images/photos/carpe-diem-9.jpg'
import CarpeDiem10 from '@/images/photos/carpe-diem-10.jpg'
import CarpeDiem11 from '@/images/photos/carpe-diem-11.jpg'
import CarpeDiem12 from '@/images/photos/carpe-diem-12.jpg'
import CarpeDiem13 from '@/images/photos/carpe-diem-13.jpg'
import CarpeDiem14 from '@/images/photos/carpe-diem-14.jpg'

import DreamTheImpossible1 from '@/images/photos/dream-the-impossible-1.jpg'
import DreamTheImpossible2 from '@/images/photos/dream-the-impossible-2.jpg'

import Other1 from '@/images/photos/other-1.jpg'
import Other2 from '@/images/photos/other-2.jpg'
import Other3 from '@/images/photos/other-3.jpg'
import Other4 from '@/images/photos/other-4.jpg'
import Other5 from '@/images/photos/other-5.jpg'

import Arps1 from '@/images/photos/arps-1.jpg'
import Arps2 from '@/images/photos/arps-2.jpg'
import Arps3 from '@/images/photos/arps-3.jpg'
import Arps4 from '@/images/photos/arps-4.jpg'
import Arps5 from '@/images/photos/arps-5.jpg'

import TATO1 from '@/images/photos/TATO-1.jpg'
import TATO2 from '@/images/photos/TATO-2.jpg'
import TATO3 from '@/images/photos/TATO-3.jpg'
import TATO4 from '@/images/photos/TATO-4.jpg'
import TATO5 from '@/images/photos/TATO-5.jpg'
import TATO6 from '@/images/photos/TATO-6.jpg'

const images = {
  begins: [
    { alt: '', key: 'begins-1', src: Begins1 },
    { alt: '', key: 'begins-1', src: Begins2 },
    { alt: '', key: 'begins-1', src: Begins3 },
    { alt: '', key: 'begins-1', src: Begins4 },
    { alt: '', key: 'begins-1', src: Begins5 },
  ],
  CQVPLA: [
    { alt: '', key: 'CQVPLA-1', src: CQVPLA1 },
    { alt: '', key: 'CQVPLA-2', src: CQVPLA2 },
    { alt: '', key: 'CQVPLA-3', src: CQVPLA3 },
    { alt: '', key: 'CQVPLA-4', src: CQVPLA4 },
    { alt: '', key: 'CQVPLA-5', src: CQVPLA5 },
  ],
  carpeDiem: [
    { alt: '', key: 'carpe-diem-1', src: CarpeDiem1 },
    { alt: '', key: 'carpe-diem-2', src: CarpeDiem2 },
    { alt: '', key: 'carpe-diem-3', src: CarpeDiem3 },
    { alt: '', key: 'carpe-diem-4', src: CarpeDiem4 },
    { alt: '', key: 'carpe-diem-5', src: CarpeDiem5 },
    { alt: '', key: 'carpe-diem-6', src: CarpeDiem6 },
    { alt: '', key: 'carpe-diem-7', src: CarpeDiem7 },
    { alt: '', key: 'carpe-diem-8', src: CarpeDiem8 },
    { alt: '', key: 'carpe-diem-9', src: CarpeDiem9 },
    { alt: '', key: 'carpe-diem-10', src: CarpeDiem10 },
    { alt: '', key: 'carpe-diem-11', src: CarpeDiem11 },
    { alt: '', key: 'carpe-diem-12', src: CarpeDiem12 },
    { alt: '', key: 'carpe-diem-13', src: CarpeDiem13 },
    { alt: '', key: 'carpe-diem-14', src: CarpeDiem14 },
  ],
  dreamTheImpossible: [
    { alt: '', key: 'dream-the-impossible-1', src: DreamTheImpossible1 },
    { alt: '', key: 'dream-the-impossible-2', src: DreamTheImpossible2 },
  ],
  other: [
    { alt: '', key: 'other-1', src: Other1 },
    { alt: '', key: 'other-2', src: Other2 },
    { alt: '', key: 'other-3', src: Other3 },
    { alt: '', key: 'other-4', src: Other4 },
    { alt: '', key: 'other-5', src: Other5 },
  ],
  arps: [
    { alt: '', key: 'arps-1', src: Arps1 },
    { alt: '', key: 'arps-2', src: Arps2 },
    { alt: '', key: 'arps-3', src: Arps3 },
    { alt: '', key: 'arps-4', src: Arps4 },
    { alt: '', key: 'arps-5', src: Arps5 },
  ],
  TATO: [
    { alt: '', key: 'TATO-1', src: TATO1 },
    { alt: '', key: 'TATO-2', src: TATO2 },
    { alt: '', key: 'TATO-3', src: TATO3 },
    { alt: '', key: 'TATO-4', src: TATO4 },
    { alt: '', key: 'TATO-5', src: TATO5 },
    { alt: '', key: 'TATO-6', src: TATO6 },
  ],
}

const projects = [
  {
    name: 'TATO',
    description: 'Description',
    link: { href: '#', label: 'youtube.com' },
    logo: LogoYoutube,
  },
  {
    name: 'Arps',
    description: 'Description',
    link: {
      href: 'https://www.youtube.com/watch?v=XuGSKuBQ1D0',
      label: 'youtube.com',
    },
    logo: LogoYoutube,
  },
  {
    name: 'Dream the Impossible',
    description: 'Description',
    link: {
      href: 'https://www.youtube.com/watch?v=L3xDOuuI7_o',
      label: 'youtube.com',
    },
    logo: LogoYoutube,
  },
  {
    name: 'Carpe Diem',
    description: 'Description',
    link: {
      href: 'https://www.youtube.com/watch?v=qZdSwrbTa7Q',
      label: 'youtube.com',
    },
    logo: LogoYoutube,
  },
  {
    name: 'CQVPLA',
    description: 'Description',
    link: {
      href: 'https://www.youtube.com/watch?v=YDlMGha2ADU',
      label: 'youtube.com',
    },
    logo: LogoYoutube,
  },
]

function LinkIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="M15.712 11.823a.75.75 0 1 0 1.06 1.06l-1.06-1.06Zm-4.95 1.768a.75.75 0 0 0 1.06-1.06l-1.06 1.06Zm-2.475-1.414a.75.75 0 1 0-1.06-1.06l1.06 1.06Zm4.95-1.768a.75.75 0 1 0-1.06 1.06l1.06-1.06Zm3.359.53-.884.884 1.06 1.06.885-.883-1.061-1.06Zm-4.95-2.12 1.414-1.415L12 6.344l-1.415 1.413 1.061 1.061Zm0 3.535a2.5 2.5 0 0 1 0-3.536l-1.06-1.06a4 4 0 0 0 0 5.656l1.06-1.06Zm4.95-4.95a2.5 2.5 0 0 1 0 3.535L17.656 12a4 4 0 0 0 0-5.657l-1.06 1.06Zm1.06-1.06a4 4 0 0 0-5.656 0l1.06 1.06a2.5 2.5 0 0 1 3.536 0l1.06-1.06Zm-7.07 7.07.176.177 1.06-1.06-.176-.177-1.06 1.06Zm-3.183-.353.884-.884-1.06-1.06-.884.883 1.06 1.06Zm4.95 2.121-1.414 1.414 1.06 1.06 1.415-1.413-1.06-1.061Zm0-3.536a2.5 2.5 0 0 1 0 3.536l1.06 1.06a4 4 0 0 0 0-5.656l-1.06 1.06Zm-4.95 4.95a2.5 2.5 0 0 1 0-3.535L6.344 12a4 4 0 0 0 0 5.656l1.06-1.06Zm-1.06 1.06a4 4 0 0 0 5.657 0l-1.061-1.06a2.5 2.5 0 0 1-3.535 0l-1.061 1.06Zm7.07-7.07-.176-.177-1.06 1.06.176.178 1.06-1.061Z"
        fill="currentColor"
      />
    </svg>
  )
}

export const metadata: Metadata = {
  title: 'Projets',
  description: 'le commencement',
}

export default function Projects() {
  return (
    <SimpleLayout
      title="le commencement"
      intro="Tout commence en 2014, quand mes parents m’achètent un iPod, où je
            découvre le montage vidéo sur “Splice”."
    >
      {/* Images */}
      <ul className="space-y-6">
        {/* Begins */}
        <li>
          <p className="mx-auto max-w-2xl text-base text-pretty text-zinc-600 dark:text-zinc-400">
            Par la suite, j’ai réalisé plusieurs petites vidéos, ai fait un
            stage de réalisation en 2017 et un documentaire sur Baloo, le chien
            de mes grands-parents en 2020.
          </p>
          <ul className="mt-6">
            {images.begins.map(({ alt, key, src }) => (
              <li key={key}>
                <Image alt={alt} src={src} className="rounded-xl" />
                <br />
              </li>
            ))}
          </ul>
        </li>

        {/* CQVPLA */}
        <li>
          <p className="mx-auto max-w-2xl text-base text-pretty text-zinc-600 dark:text-zinc-400">
            En avril 2023, j’ai réalisé mon premier clip ! Celui d’un artiste
            nommé “Anonyme B” pour sa chanson “CQVPLA”
          </p>
          <ul className="mt-6">
            {images.CQVPLA.map(({ alt, key, src }) => (
              <li key={key}>
                <Image alt={alt} src={src} className="rounded-xl" />
                <br />
              </li>
            ))}
          </ul>
        </li>

        {/* Carpe Diem */}
        <li>
          <p className="mx-auto max-w-2xl text-base text-pretty text-zinc-600 dark:text-zinc-400">
            En juin 2021, j’ai commencé l’écriture de mon premier court-métrage
            intitulé “<strong>Carpe diem</strong>”. 2 ans plus tard j’ai pu le
            projeter dans le cinéma de ma ville devant près de 200 personnes.
          </p>
          <br />
          <p className="mx-auto max-w-2xl text-base text-pretty text-zinc-600 dark:text-zinc-400">
            C’est de loin mon plus grand projet jusqu’à maintenant. Tout au long
            de cette aventure j’ai beaucoup appris et ai fait beaucoup
            d’erreurs.{' '}
            <strong>
              Mais à défaut d’être parfait ce projet existe et c’est ma plus
              belle réussite.
            </strong>
          </p>
          <ul className="mt-6">
            {images.carpeDiem.map(({ alt, key, src }) => (
              <li key={key}>
                <Image alt={alt} src={src} className="rounded-xl" />
                <br />
              </li>
            ))}
          </ul>
        </li>

        {/* Dream the Impossible */}
        <li>
          <p className="mx-auto max-w-2xl text-base text-pretty text-zinc-600 dark:text-zinc-400">
            En Aout 2024,{' '}
            <strong>
              j’ai réalisé mon 1er documentaire sur mon idole Lewis Hamilton
            </strong>
            .
          </p>
          <br />
          <p className="mx-auto max-w-2xl text-base text-pretty text-zinc-600 dark:text-zinc-400">
            Dans cette rétrospective de 10min, je retrace les moments clés de sa
            carrière en formule 1.
          </p>
          <ul className="mt-6">
            {images.dreamTheImpossible.map(({ alt, key, src }) => (
              <li key={key}>
                <Image alt={alt} src={src} className="rounded-xl" />
                <br />
              </li>
            ))}
          </ul>
        </li>

        {/* Other */}
        <li>
          <p className="mx-auto max-w-2xl text-base text-pretty text-zinc-600 dark:text-zinc-400">
            Depuis ma rentrée à EICAR en septembre 2024,{' '}
            <strong>
              j’ai eu l’opportunité de participer à plusieurs court-métrages
            </strong>{' '}
            en tant que chef opérateur, cadreur, monteur, photographe, élec ou
            même acteur.
          </p>
          <br />
          <p className="mx-auto max-w-2xl text-base text-pretty text-zinc-600 dark:text-zinc-400">
            Certains de ces projets ne sont pas sortie ou sont encore en post
            production, ou ne sont jamais sortie, excepté “
            <strong>Sous le même toi</strong>” , un court-métrage où j’ai été
            cadreur.
          </p>
          <ul className="mt-6">
            {images.other.map(({ alt, key, src }) => (
              <li key={key}>
                <Image alt={alt} src={src} className="rounded-xl" />
                <br />
              </li>
            ))}
          </ul>
        </li>

        {/* Arps */}
        <li>
          <p className="mx-auto max-w-2xl text-base text-pretty text-zinc-600 dark:text-zinc-400">
            Pendant ma première année, j’ai eu l’opportunité de réaliser mon
            deuxième clip pour La Confizerie, une fanfare parisienne.
          </p>
          <ul className="mt-6">
            {images.arps.map(({ alt, key, src }) => (
              <li key={key}>
                <Image alt={alt} src={src} className="rounded-xl" />
                <br />
              </li>
            ))}
          </ul>
        </li>

        {/* TATO */}
        <li>
          <p className="mx-auto max-w-2xl text-base text-pretty text-zinc-600 dark:text-zinc-400">
            Deux ans après Carpe Diem, j’ai de nouveau réalisé un court métrage,
            mais cette fois-ci écrit par une autre personne.
          </p>
          <br />
          <p className="mx-auto max-w-2xl text-base text-pretty text-zinc-600 dark:text-zinc-400">
            En début d’année, Zhanna Didynets m’a contacté pour réaliser TATO,
            un court métrage en ukrainien qu’elle avait écrit. Ce projet raconte
            l’histoire d’une famille vivant ses derniers instants ensemble avant
            que le père ne parte à la guerre.
          </p>
          <br />
          <p className="mx-auto max-w-2xl text-base text-pretty text-zinc-600 dark:text-zinc-400">
            Ce projet est encore en post-production ; il sortira début 2026.
          </p>
          <ul className="mt-6">
            {images.TATO.map(({ alt, key, src }) => (
              <li key={key}>
                <Image alt={alt} src={src} className="rounded-xl" />
                <br />
              </li>
            ))}
          </ul>
        </li>
      </ul>

      {/* Projects */}
      <ul className="mt-6 grid grid-cols-1 gap-x-12 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <Card as="li" key={project.name}>
            <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-md ring-1 shadow-zinc-800/5 ring-zinc-900/5 dark:border dark:border-zinc-700/50 dark:bg-zinc-800 dark:ring-0">
              <Image src={project.logo} alt="" className="size-8" unoptimized />
            </div>
            <h2 className="mt-6 text-base font-semibold text-zinc-800 dark:text-zinc-100">
              <Card.Link href={project.link.href}>{project.name}</Card.Link>
            </h2>
            <Card.Description>{project.description}</Card.Description>
            <p className="relative z-10 mt-6 flex text-sm font-medium text-zinc-400 transition group-hover:text-teal-500 dark:text-zinc-200">
              <LinkIcon className="h-6 w-6 flex-none" />
              <span className="ml-2">{project.link.label}</span>
            </p>
          </Card>
        ))}
      </ul>
    </SimpleLayout>
  )
}

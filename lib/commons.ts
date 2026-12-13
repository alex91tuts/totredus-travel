import type { WikimediaPhoto } from './travelPhotos'

const source = 'https://commons.wikimedia.org/wiki/'
const changes = 'Redimensionare, conversie WebP'
const rasnov: WikimediaPhoto[] = [
  { src: '/images/commons/oras-rasnov.webp', alt: 'Râșnov văzut din cetate, 2008', author: 'Christian Giuşcă',
    authorUrl: source + 'File:R%C3%A2%C5%9Fnov-from-the-fortress-01.jpg#Summary',
    sourceUrl: source + 'File:R%C3%A2%C5%9Fnov-from-the-fortress-01.jpg', license: 'CC BY-SA 3.0', changes },
  { src: '/images/commons/cetate-rasnov.webp', alt: 'Cetatea Râșnov iarna, 2012', author: 'Doru10stefan',
    authorUrl: source + 'User:Doru10stefan', sourceUrl: source + 'File:Rasnov_Fortress.jpg', license: 'CC BY-SA 3.0 RO', changes },
  { src: '/images/commons/curte-rasnov.webp', alt: 'În interiorul cetății Râșnov, 2007', author: 'Deerstop',
    authorUrl: source + 'User:Deerstop', sourceUrl: source + 'File:R%C3%A2%C5%9Fnov_inside.jpg', license: 'CC BY-SA 4.0', changes },
]
const bicaz: WikimediaPhoto[] = [
  { src: '/images/commons/lac-bicaz.webp', alt: 'Lacul Izvorul Muntelui văzut de pe munte, 2024', author: 'Semcreate',
    authorUrl: source + 'User:Semcreate', sourceUrl: source + 'File:Vedere_spre_Lacul_Izvorul_Muntelui.jpg', license: 'CC BY-SA 4.0', changes },
]
export const commons: Record<string, WikimediaPhoto[]> = {
  'locuri-vizitat-rasnov': rasnov, 'cetatea-rasnov': rasnov,
  'locuri-vizitat-in-bicaz-atractii-obiective-turistice': bicaz, 'lacul-bicaz': bicaz, 'barajul-bicaz': bicaz,
}

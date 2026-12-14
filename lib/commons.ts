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
const archive = {
  piata: ['Rasnov_Piata_Unirii.jpg', 'Andrei kokelburg', 'CC BY-SA 3.0 RO'],
  panorama: ['Panorama_Cetatea_Rasnov.jpg', 'Bogdan Stanciu', 'CC BY-SA 3.0 RO'],
  view: ['Peisaj_Rasnov_superb.JPG', 'Treteen', 'CC BY 3.0'],
  hall1: ['Valea_Cet%C4%83%C8%9Bii_cave_1.jpg', 'kallerna', 'CC BY-SA 4.0'],
  hall4: ['Valea_Cet%C4%83%C8%9Bii_cave_4.jpg', 'kallerna', 'CC BY-SA 4.0'],
  cave: ['Valea_Cetatii_Cave_Romania.jpg', 'Myrabella', 'CC BY-SA 3.0'],
  bear: ['Bear_climbing_a_tree_in_Libearty_Bear_Sanctuary_(32147519364).jpg', 'Nicolas Vollmer', 'CC BY 2.0'],
  gate: ['Libearty_Bear_Sanctuary_entrance,_Z%C4%83rne%C8%99ti,_2017.jpg', 'DimiTalen', 'CC0 1.0'],
  woods: ['Libearty_Bear_Sanctuary_1230786.jpg', 'Flominator', 'CC BY-SA 4.0'],
  lib: ['Libearty_Bear_Sanctuary_1230781.jpg', 'Flominator', 'CC BY-SA 4.0'],
  bazos: ['Parc_bazos.jpg', 'FlaC', 'CC BY-SA 4.0'],
  buzias: ['Buzias_-_parcul_acoperit.JPG', 'Yo6own', 'CC BY-SA 3.0 RO'],
  siria: ['Cetatea_Siria.JPG', 'Sorin Gheorghe Bolog', 'CC BY-SA 3.0 RO'],
  arad: ['Arad_-_Prim%C4%83ria_Arad_(44804955241).jpg', 'Fred Romero', 'CC BY 2.0'],
} as const

function archivePhoto(name: keyof typeof archive, alt: string, en = false): WikimediaPhoto {
  const [file, author, license] = archive[name]
  const sourceUrl = source + 'File:' + file
  return {
    src: '/images/commons/dec14-' + name + '.webp', alt, author, sourceUrl,
    authorUrl: sourceUrl + '#Summary', license,
    changes: en ? 'Resized and converted to WebP' : changes,
  }
}

export const commons: Record<string, WikimediaPhoto[]> = {
  'pestera-valea-cetatii-rasnov': [
    archivePhoto('hall4', 'Scările și pasarela din Peștera Valea Cetății, 2022'),
    archivePhoto('hall1', 'Intrarea în Peștera Valea Cetății, aprilie 2022'),
    archivePhoto('cave', 'Bolta de calcar deasupra traseului din Peștera Valea Cetății, 2012'),
  ],
  'rezervatia-de-ursi-libearty-zarnesti': [
    archivePhoto('bear', 'Urs cățărat într-un copac la Libearty, 2016'),
    archivePhoto('gate', 'Drumul de acces și intrarea în sanctuarul Libearty, 2017'),
    archivePhoto('woods', 'Urșii Bim și Bam în sanctuarul din Zărnești, 2017'),
    archivePhoto('lib', 'Ursul Bim la Libearty în august 2017'),
  ],
  'unde-te-cazezi-in-rasnov': [
    archivePhoto('piata', 'Fațadele din Piața Unirii, Râșnov, ianuarie 2010'),
    archivePhoto('view', 'Acoperișurile Râșnovului văzute de pe deal iarna, fotografie de arhivă'),
    archivePhoto('panorama', 'Accesul spre cetatea Râșnov înainte de restaurare, 2012'),
  ],
  'things-to-do-in-rasnov': [
    archivePhoto('panorama', 'The approach to Râșnov Fortress before restoration, 2012', true),
    archivePhoto('piata', 'Houses on Piața Unirii in January 2010', true),
    archivePhoto('view', 'Snow-covered rooftops seen from the fortress hill, archive photo', true),
    archivePhoto('hall4', 'Stairs and walkways inside Valea Cetății Cave, 2022', true),
    archivePhoto('hall1', 'Entrance to Valea Cetății Cave in April 2022', true),
    archivePhoto('cave', 'Limestone above the visitor route inside Valea Cetății Cave, 2012', true),
  ],
  'day-trips-from-timisoara': [
    archivePhoto('bazos', 'Autumn foliage along a path in Bazoș Arboretum, 2019', true),
    archivePhoto('arad', 'Arad town hall and the tram lines on Bulevardul Revoluției, 2018', true),
    archivePhoto('buzias', 'The covered wooden colonnade in Buziaș spa park, 2012', true),
    archivePhoto('siria', 'The hill and the ruins of Șiria fortress in summer, 2011', true),
  ],
  'locuri-vizitat-rasnov': rasnov, 'cetatea-rasnov': rasnov,
  'locuri-vizitat-in-bicaz-atractii-obiective-turistice': bicaz, 'lacul-bicaz': bicaz, 'barajul-bicaz': bicaz,
}

import type { PageLoad } from './$types';

type Attribution = {
  title: string;
  artist: string | null;
  date: string | null;
  institution: string;
  country: string;
  medium?: string;
  source?: string;
  provider?: string;
  aggregator?: string;
  rights: 'Public Domain';
  url?: string;
};

const images: Array<{
  name: string;
  attribution: Attribution;
}> = [
    {
      name: 'europeana-LpCq6mjbMPo-unsplash.jpg',
      attribution: {
        title: 'Flowers in a Glass Vase',
        artist: 'Abraham Mignon',
        date: '1670',
        institution: 'Mauritshuis',
        country: 'Netherlands',
        provider: 'Digitale Collectie',
        rights: 'Public Domain'
      }
    },
    {
      name: 'europeana-YIfFVwDcgu8-unsplash.jpg',
      attribution: {
        title: 'Flower Still Life with a Timepiece',
        artist: 'Willem van Aelst',
        date: '1663',
        institution: 'Mauritshuis',
        country: 'Netherlands',
        provider: 'Digitale Collectie',
        rights: 'Public Domain'
      }
    },
    {
      name: 'europeana-w6PYXHtNls8-unsplash.jpg',
      attribution: {
        title: 'Still Life with Flowers',
        artist: 'Unknown',
        date: '1673',
        institution: 'Rijksmuseum',
        country: 'Netherlands',
        source: 'Europeana (SK-C-215)',
        rights: 'Public Domain'
      }
    },
    {
      name: 'europeana-qi9jveT9X6A-unsplash.jpg',
      attribution: {
        title: 'Vase with Flowers',
        artist: 'Unknown',
        date: 'c. 1700',
        institution: 'Mauritshuis',
        country: 'Netherlands',
        provider: 'Digitale Collectie',
        rights: 'Public Domain'
      }
    },
    {
      name: 'europeana-jVIGXRapAO4-unsplash.jpg',
      attribution: {
        title: 'Still Life with Flowers',
        artist: 'Unknown',
        date: '1721',
        institution: 'Rijksmuseum',
        country: 'Netherlands',
        source: 'Europeana (SK-A-336)',
        rights: 'Public Domain'
      }
    },
    {
      name: 'europeana-FJnidYxSruw-unsplash.jpg',
      attribution: {
        title: 'Still Life with Flowers',
        artist: 'Unknown',
        date: 'c. 1650–1670',
        institution: 'Rijksmuseum',
        country: 'Netherlands',
        source: 'Europeana (SK-A-355)',
        rights: 'Public Domain'
      }
    },
    {
      name: 'the-cleveland-museum-of-art-PFppOnfA3YY-unsplash.jpg',
      attribution: {
        title: 'Flowers in a Glass',
        artist: 'Ambrosius Bosschaert',
        date: '1606',
        institution: 'Cleveland Museum of Art',
        country: 'United States',
        medium: 'Oil on copper',
        rights: 'Public Domain'
      }
    },
    {
      name: 'europeana-Q23DdAXocs4-unsplash.jpg',
      attribution: {
        title: 'Still Life with Flowers in a Wan-li Vase',
        artist: 'Unknown',
        date: '1619',
        institution: 'Rijksmuseum',
        country: 'Netherlands',
        aggregator: 'Rijksmuseum',
        provider: 'Rijksmuseum',
        rights: 'Public Domain',
        url: 'https://www.europeana.eu/item/90402/SK_A_1522'
      }
    }
  ];

export const load: PageLoad = async () => {
  return {
    images
  };
};


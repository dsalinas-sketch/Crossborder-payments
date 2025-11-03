import { Region } from '../types';

export const regions: Region[] = [
  {
    id: 'north-america',
    name: 'North America',
    countries: [
      { code: 'CA', name: 'Canada', flag: '🇨🇦' },
      { code: 'MX', name: 'Mexico', flag: '🇲🇽' },
      { code: 'US', name: 'United States of America', flag: '🇺🇸' }
    ]
  },
  {
    id: 'european-union',
    name: 'European Union',
    countries: [
      { code: 'AT', name: 'Austria', flag: '🇦🇹' },
      { code: 'BE', name: 'Belgium', flag: '🇧🇪' },
      { code: 'BG', name: 'Bulgaria', flag: '🇧🇬' },
      { code: 'HR', name: 'Croatia', flag: '🇭🇷' },
      { code: 'CY', name: 'Cyprus', flag: '🇨🇾' },
      { code: 'CZ', name: 'Czech Republic', flag: '🇨🇿' },
      { code: 'DK', name: 'Denmark', flag: '🇩🇰' },
      { code: 'EE', name: 'Estonia', flag: '🇪🇪' },
      { code: 'FI', name: 'Finland', flag: '🇫🇮' },
      { code: 'FR', name: 'France', flag: '🇫🇷' },
      { code: 'DE', name: 'Germany', flag: '🇩🇪' },
      { code: 'GR', name: 'Greece', flag: '🇬🇷' },
      { code: 'HU', name: 'Hungary', flag: '🇭🇺' },
      { code: 'IE', name: 'Ireland', flag: '🇮🇪' },
      { code: 'IT', name: 'Italy', flag: '🇮🇹' },
      { code: 'LV', name: 'Latvia', flag: '🇱🇻' },
      { code: 'LT', name: 'Lithuania', flag: '🇱🇹' },
      { code: 'LU', name: 'Luxembourg', flag: '🇱🇺' },
      { code: 'MT', name: 'Malta', flag: '🇲🇹' },
      { code: 'NL', name: 'Netherlands', flag: '🇳🇱' },
      { code: 'PL', name: 'Poland', flag: '🇵🇱' },
      { code: 'PT', name: 'Portugal', flag: '🇵🇹' },
      { code: 'RO', name: 'Romania', flag: '🇷🇴' },
      { code: 'SK', name: 'Slovakia', flag: '🇸🇰' },
      { code: 'SI', name: 'Slovenia', flag: '🇸🇮' },
      { code: 'ES', name: 'Spain', flag: '🇪🇸' },
      { code: 'SE', name: 'Sweden', flag: '🇸🇪' }
    ]
  }
];
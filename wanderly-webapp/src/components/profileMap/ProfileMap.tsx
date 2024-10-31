import { Country } from '@/types/country';
import WorldMap from 'react-svg-worldmap';

const ProfileMap = ({ countries }: { countries: Country[] }) => {
  return (
    <div>
      <WorldMap
        color="#2443ff"
        size="xxl"
        data={countries.map((e) => {
          return { country: e.isocode, value: ' - Visited' };
        })}
      />
    </div>
  );
};

export default ProfileMap;

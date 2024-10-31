import WorldMap from 'react-svg-worldmap';
import { DisplayCountry } from '@/pages/profile';

const ProfileMap = ({ countries }: { countries: DisplayCountry[] }) => {
  return (
    <div>
      <WorldMap color="#2443ff" size="xxl" data={countries} />
    </div>
  );
};

export default ProfileMap;

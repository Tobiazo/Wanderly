import { Country } from '@/types/country';
import WorldMap from 'react-svg-worldmap';

const ProfileMap = ({ countries }: { countries?: Country[] }) => {
  const displayVisited = countries?.map((element) => {

    return { country: element.isocode, value: 1 };
  });

  return (
    <div>
      <WorldMap color="#2443ff" size="xxl" data={displayVisited ?? []} />
    </div>
  );
};

export default ProfileMap;

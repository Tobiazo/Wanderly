import WorldMap from 'react-svg-worldmap';

interface DisplayCountry {
  country: string;
  value: number;
}

const ProfileMap = ({ countries }: { countries?: DisplayCountry[] }) => {
  return (
    <div>
      <WorldMap color="#2443ff" size="xxl" data={countries ?? []} />
    </div>
  );
};

export default ProfileMap;

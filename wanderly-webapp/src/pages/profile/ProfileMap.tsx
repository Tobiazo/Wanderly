import { Country } from '@/types/country';
import WorldMap from 'react-svg-worldmap';
import { useTheme } from '@/components/themeProvider';
import { Card } from '@/components/ui/card';

const ProfileMap = ({ countries }: { countries?: Country[] }) => {
  const displayVisited = countries?.map((element) => {
    return { country: element.isocode, value: '' };
  });
  const { theme } = useTheme();

  return (
    <Card className="bg-slate-200 dark:bg-gray-900 flex justify-center w-full mt-4 container mx-auto">
      <WorldMap
        color={theme === 'dark' ? 'white' : 'black'}
        backgroundColor="transparent"
        borderColor={theme === 'dark' ? 'white' : 'black'}
        size="responsive"
        data={displayVisited ?? []}
      />
    </Card>
  );
};

export default ProfileMap;

import { Country } from '@/types/country';
import WorldMap, { CountryContext } from 'react-svg-worldmap';
import { useTheme } from '@/components/themeProvider';
import { Card } from '@/components/ui/card';

const ProfileMap = ({ countries }: { countries?: Country[] }) => {
  const displayVisited = countries?.map((element) => ({
    country: element.isocode,
    value: '',
  }));
  const { theme } = useTheme();

  const styleFunction = (countryData: CountryContext<string>) => {
    const isVisited = countries?.some((c) => c.isocode.toLowerCase() === countryData.countryCode.toLowerCase());

    return {
      fill: isVisited ? (theme === 'dark' ? 'white' : 'black') : 'transparent',
      stroke: theme === 'dark' ? 'white' : 'black',
      cursor: 'default',
    };
  };

  return (
    <Card className="bg-slate-200 dark:bg-gray-900 flex justify-center w-full mt-4 container mx-auto">
      <WorldMap
        backgroundColor="transparent"
        size="responsive"
        data={displayVisited ?? []}
        styleFunction={styleFunction}
      />
    </Card>
  );
};

export default ProfileMap;

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { selectAllowedQueryFilters } from '@/redux/features/city/citySlice';
import { useAppSelector } from '@/redux/hooks';
import { Continent } from '@/types/continent';
import { useEffect } from 'react';

interface CityGridHeaderDesktopProps {
  setSortOrder: (value: 'asc' | 'desc' | 'population-asc' | 'population-desc') => void;
  setContinentFilter: (value: string) => void;
  continentFilter: string;
  continents: Continent[];
  applyFilter: () => void;
}

const CityGridHeaderDesktop: React.FC<CityGridHeaderDesktopProps> = ({
  continents,
  setSortOrder,
  setContinentFilter,
  continentFilter,
  applyFilter,
}) => {
  useEffect(() => {
    applyFilter();
  }, [applyFilter]);
  const allowedFilters = useAppSelector(selectAllowedQueryFilters);

  return (
    <section className="flex items-center" data-testid="desktop-header">
      <Select onValueChange={setContinentFilter}>
        <SelectTrigger className="w-52">
          <SelectValue
            aria-label="Select Continent"
            placeholder={continentFilter && continentFilter !== 'none' ? continentFilter : 'Select Continent'}
          />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectItem value="none">All Continents</SelectItem>
            {continents.map((continent) => (
              <SelectItem
                key={continent.name}
                value={continent.name}
                disabled={!allowedFilters.continents?.map((e) => e.continentId).includes(continent.name)}
              >
                {continent.name} ({allowedFilters.continents?.find((e) => e.continentId === continent.name)?.count ?? 0}
                )
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>

      <Select onValueChange={setSortOrder}>
        <SelectTrigger className="m-2 w-32">
          <SelectValue placeholder="Sort By" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Alphabetic</SelectLabel>
            <SelectItem value="asc">A to Z</SelectItem>
            <SelectItem value="desc">Z to A</SelectItem>
            <SelectLabel>Population</SelectLabel>
            <SelectItem value="population-asc">Low to High</SelectItem>
            <SelectItem value="population-desc">High to Low</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </section>
  );
};
export { CityGridHeaderDesktop };

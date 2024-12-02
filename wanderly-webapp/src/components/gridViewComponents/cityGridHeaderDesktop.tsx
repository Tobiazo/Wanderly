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
  sortOrder: 'asc' | 'desc' | 'population-asc' | 'population-desc';
  setContinentFilter: (value: string) => void;
  continentFilter: string;
  continents: Continent[];
  applyFilter: () => void;
}

const CityGridHeaderDesktop: React.FC<CityGridHeaderDesktopProps> = ({
  continents,
  setSortOrder,
  sortOrder,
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
      <Select onValueChange={setContinentFilter} defaultValue={continentFilter} aria-label="Select Continent">
        <SelectTrigger
          className="w-52"
          aria-haspopup="listbox"
          aria-expanded={!!continentFilter}
          aria-controls="continent-listbox"
          aria-label="Select Continent"
        >
          <SelectValue placeholder="Select Continent" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectItem value="none" aria-label="All Continents">
              All Continents
            </SelectItem>
            {continents.map((continent) => (
              <SelectItem
                key={continent.name}
                value={continent.name}
                disabled={!allowedFilters.continents?.map((e) => e.continentId).includes(continent.name)}
                aria-label={`${continent.name} (${allowedFilters.continents?.find((e) => e.continentId === continent.name)?.count ?? 0})`}
              >
                {continent.name} ({allowedFilters.continents?.find((e) => e.continentId === continent.name)?.count ?? 0}
                )
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>

      <Select onValueChange={setSortOrder} defaultValue={sortOrder} aria-label="Select Sorting">
        <SelectTrigger className="m-2 w-32" aria-label="Select Sorting">
          <SelectValue placeholder="Sort By" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel id="alphabetic-label">Alphabetic</SelectLabel>
            <SelectItem value="asc" aria-label="Sort A to Z">
              A to Z
            </SelectItem>
            <SelectItem value="desc" aria-label="Sort Z to A">
              Z to A
            </SelectItem>
            <SelectLabel id="population-label">Population</SelectLabel>
            <SelectItem value="population-asc" aria-label="Sort Low to High">
              Low to High
            </SelectItem>
            <SelectItem value="population-desc" aria-label="Sort High to Low">
              High to Low
            </SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </section>
  );
};
export { CityGridHeaderDesktop };

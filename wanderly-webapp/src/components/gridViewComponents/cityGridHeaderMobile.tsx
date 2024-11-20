import { FaFilter } from 'react-icons/fa6';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import { Continent } from '@/types/continent';
import { useAppSelector } from '@/redux/hooks';
import { selectAllowedQueryFilters } from '@/redux/features/city/citySlice';

interface CityGridHeaderMobileProps {
  setSortOrder: (value: 'asc' | 'desc' | 'population-asc' | 'population-desc') => void;
  sortOrder: string;
  setContinentFilter: (value: string) => void;
  continentFilter: string;
  applyFilter: () => void;
  continents: Continent[];
}

const CityGridHeaderMobile: React.FC<CityGridHeaderMobileProps> = ({
  setSortOrder,
  sortOrder,
  setContinentFilter,
  continentFilter,
  applyFilter,
  continents,
}) => {
  const allowedFilters = useAppSelector(selectAllowedQueryFilters);
  return (
    <section className="flex flex-row items-center space-x-2 w-3/4 my-2" data-testid="mobile-header">
      <Drawer>
        <DrawerTrigger asChild>
          <Button aria-label="filter">
            <FaFilter />
          </Button>
        </DrawerTrigger>
        <DrawerContent className="space-y-4">
          <DrawerHeader className="text-left">
            <DrawerTitle>Filters and Sorting</DrawerTitle>
            <DrawerDescription>Adjust the filters and sorting to find the perfect city for you.</DrawerDescription>
          </DrawerHeader>

          <Separator className="m-1" />
          <section className="py-2">
            <Select onValueChange={setSortOrder}>
              <SelectTrigger className="w-11/12 m-auto">
                <SelectValue
                  placeholder={sortOrder === 'asc' ? 'A to Z' : sortOrder === 'desc' ? 'Z to A' : 'Sort By'}
                ></SelectValue>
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

          <Separator />

          <section className="py-2">
            <Select onValueChange={setContinentFilter}>
              <SelectTrigger className="w-11/12 m-auto">
                <SelectValue
                  placeholder={continentFilter && continentFilter !== 'none' ? continentFilter : 'Filter by continent'}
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
                      {continent.name} (
                      {allowedFilters.continents?.find((e) => e.continentId === continent.name)?.count ?? 0})
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </section>

          <Separator className="" />
          <DrawerFooter className="pt-2">
            <DrawerClose asChild>
              <Button onClick={() => applyFilter()} className="m-4 ">
                Apply Filters
              </Button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </section>
  );
};
export { CityGridHeaderMobile };

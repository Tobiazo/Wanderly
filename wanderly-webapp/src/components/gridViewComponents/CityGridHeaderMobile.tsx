import { Button } from '../ui/button';
import { Input } from '@/components/ui/input';
import { FaFilter } from 'react-icons/fa6';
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
import { useState } from 'react';
import { Continent } from '@/types/continent';
import { useDebouncedCallback } from 'use-debounce';

interface CityGridHeaderMobileProps {
  setSortOrder: (value: 'asc' | 'desc' | 'population-asc' | 'population-desc') => void;
  sortOrder: string;
  setContinentFilter: (value: string) => void;
  continentFilter: string;
  setSearchTerm: (value: string) => void;
  applyFilter: () => void;
  continents: Continent[];
}

const CityGridHeaderMobile: React.FC<CityGridHeaderMobileProps> = ({
  setSortOrder,
  sortOrder,
  setContinentFilter,
  continentFilter,
  setSearchTerm,
  applyFilter,
  continents,
}) => {
  const [open, setOpen] = useState(false);

  const debounce = useDebouncedCallback((value: string) => {
    setSearchTerm(value);
    applyFilter();
  }, 200);

  return (
    <div className="flex md:hidden flex-row items-center space-x-2 w-3/4 my-2" data-testid="mobile-header">
      {/* Search */}
      <Input
        type="query"
        placeholder="Search for anything"
        onChange={(e) => {
          debounce(e.target.value);
        }}
      />

      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerTrigger asChild>
          <Button aria-label="filter">
            <FaFilter />
          </Button>
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader className="text-left">
            <DrawerTitle>Filters and Sorting</DrawerTitle>
            <DrawerDescription>Adjust the filters and sorting to find the perfect city for you.</DrawerDescription>
          </DrawerHeader>

          <Separator className="m-1" />
          <div className="py-2">
            <Select onValueChange={setSortOrder}>
              <SelectTrigger className="w-11/12 m-auto">
                <SelectValue
                  placeholder={sortOrder === 'asc' ? 'A to Z' : sortOrder === 'desc' ? 'Z to A' : 'Sort By'}
                ></SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel> Alphabetic </SelectLabel>
                  <SelectItem value="asc">A to Z</SelectItem>
                  <SelectItem value="desc">Z to A</SelectItem>
                  <SelectLabel> Population </SelectLabel>
                  <SelectItem value="population-asc"> Low to High </SelectItem>
                  <SelectItem value="population-desc"> High to Low </SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          <Separator className="m-1" />

          <div className="py-2">
            <Select onValueChange={setContinentFilter}>
              <SelectTrigger className="w-11/12 m-auto">
                <SelectValue
                  placeholder={continentFilter && continentFilter !== 'none' ? continentFilter : 'Filter by'}
                />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="none">All Continents</SelectItem>
                  {continents.map((continent) => (
                    <SelectItem key={continent.name} value={continent.name}>
                      {continent.name}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          <Separator className="" />
          <DrawerFooter className="pt-2">
            <DrawerClose asChild>
              <Button onClick={() => applyFilter()} className="m-4">
                Apply Filters
              </Button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  );
};
export { CityGridHeaderMobile };

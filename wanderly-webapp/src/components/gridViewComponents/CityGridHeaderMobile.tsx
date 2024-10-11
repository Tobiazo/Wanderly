import '../../index.css';
import { Button } from '../ui/button';
import { Input } from '@/components/ui/input';
import { FaFilter } from 'react-icons/fa6';
import { Separator } from '@/components/ui/separator';
import { Label } from '@/components/ui/label';
import { DualRangeSlider } from '@/components/ui/slider';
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

interface CityGridHeaderMobileProps {
  handleSort: (value: string) => void;
  setContinentFilter: (value: string) => void;
  continentFilter: string;
  populationRange: number[];
  setPopulationRange: (value: number[]) => void;
  applyFilter: () => void;
}

const CityGridHeaderMobile: React.FC<CityGridHeaderMobileProps> = ({
  handleSort,
  setContinentFilter,
  continentFilter,
  populationRange,
  setPopulationRange,
  applyFilter,
}) => {
  // const [openFilters, setOpenFilters] = useState(false);
  const [open, setOpen] = useState(false);

  return (
    <div className={'flex items-center space-x-2'}>
      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerTrigger asChild>
          <Button>
            {' '}
            <FaFilter />{' '}
          </Button>
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader className="text-left">
            <DrawerTitle>Filters and Sorting</DrawerTitle>
            <DrawerDescription>Adjust the filters and sorting to find the perfect city for you.</DrawerDescription>
          </DrawerHeader>

          <Separator className="m-1" />
          <div className="py-2">
            {/* Sorting */}
            {/* TODO: Sorting logic */}
            <Select onValueChange={handleSort}>
              <SelectTrigger className="w-11/12 m-auto">
                <SelectValue placeholder="Sort By"></SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel> Alphabetic </SelectLabel>
                  <SelectItem value="asc">Ascending</SelectItem>
                  <SelectItem value="desc">Descending</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          <Separator className="m-1" />

          <div className="py-2">
            {/* Continent Filter */}
            <Select onValueChange={setContinentFilter}>
              <SelectTrigger className="w-11/12 m-auto">
                <SelectValue
                  placeholder={continentFilter && continentFilter !== 'none' ? continentFilter : 'Filter by'}
                />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="none">All Continents</SelectItem>
                  <SelectItem value="Africa">Africa</SelectItem>
                  <SelectItem value="Asia">Asia</SelectItem>
                  <SelectItem value="Europe">Europe</SelectItem>
                  <SelectItem value="North America">North America</SelectItem>
                  <SelectItem value="South America">South America</SelectItem>
                  <SelectItem value="Oceania">Oceania</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          <Separator className="m-1" />
          <div className="m-2">
            {' '}
            <Label> Population </Label>{' '}
          </div>
          <div className="my-2">
            {/* Population Filter */}

            <DualRangeSlider
              className="w-5/6 m-auto"
              label={(value) => value}
              labelPosition="bottom"
              value={populationRange}
              onValueChange={setPopulationRange}
              min={0}
              max={50000000}
              step={1}
            />
          </div>

          <DrawerFooter className="pt-2">
            <DrawerClose asChild>
              <Button onClick={applyFilter} className="m-4">
                Apply Filters
              </Button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>

      {/* Search */}
      {/*TODO: Search logic*/}
      <Input type="query" placeholder="Search" className="sm:w-1/2" />
      <Button type="submit"> Search </Button>
    </div>
  );
};
export { CityGridHeaderMobile };

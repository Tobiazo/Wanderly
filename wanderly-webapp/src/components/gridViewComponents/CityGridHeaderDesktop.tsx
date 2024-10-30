import '../../index.css';
import { Input } from '@/components/ui/input';
import { DualRangeSlider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Label } from '@/components/ui/label';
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
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import debounce from 'lodash.debounce';
import { useMemo } from 'react';

interface CityGridHeaderDesktopProps {
  setSortOrder: (value: 'asc' | 'desc') => void;
  setToggleView: (value: boolean) => void;
  setContinentFilter: (value: string) => void;
  continentFilter: string;
  populationRange: number[];
  setPopulationRange: (value: number[]) => void;
  toggleView: boolean;
  setSearchTerm: (value: string) => void;
  applyFilter: () => void;
}

const CityGridHeaderDesktop: React.FC<CityGridHeaderDesktopProps> = ({
  setSortOrder,
  setContinentFilter,
  continentFilter,
  populationRange,
  setPopulationRange,
  setToggleView,
  toggleView,
  setSearchTerm,
  applyFilter,
}) => {
  const debounceSearch = useMemo(
    () =>
      debounce((value: string) => {
        setSearchTerm(value);
      }, 500),
    [setSearchTerm],
  );

  return (
    <div className="md:flex hidden items-center space-x-2 w-3/4">
      {/* Search */}
      <Input
        type="query"
        placeholder="Search"
        className="w-full"
        onChange={(e) => {
          debounceSearch(e.target.value);
        }}
      />

      {/* Filters */}
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline"> Filters </Button>
        </DialogTrigger>
        <DialogContent className=" m-1 sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Filter Options</DialogTitle>
          </DialogHeader>
          <div className="mt-1 mb-3">
            {/* Continent Filter */}
            <Label className="p-1"> Continent </Label>
            <Select onValueChange={setContinentFilter}>
              <SelectTrigger className="mb-4 mt-2">
                <SelectValue
                  placeholder={continentFilter && continentFilter !== 'none' ? continentFilter : 'Select Continent'}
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
            <Separator className="m-1" />
            <div className="m-2">
              <Label> Population </Label>
            </div>
            <div className="my-8">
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
            <Separator className="m-1" />
          </div>
          <DialogFooter className="sm:justify-start">
            <DialogClose asChild>
              <Button variant="default" onClick={applyFilter}>
                Apply filters
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Sorting */}
      <Select onValueChange={setSortOrder}>
        <SelectTrigger className="m-2 max-w-24">
          <SelectValue placeholder={'Sort By'}></SelectValue>
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel> Alphabetic </SelectLabel>
            <SelectItem value="asc"> A to Z </SelectItem>
            <SelectItem value="desc"> Z to A </SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>

      {/* Change of View */}
      <Button className="m-2" onClick={() => setToggleView(!toggleView)}>
        Toggle View
      </Button>
    </div>
  );
};
export { CityGridHeaderDesktop };

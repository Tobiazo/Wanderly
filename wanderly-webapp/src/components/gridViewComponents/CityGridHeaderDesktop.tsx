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
import { Continent } from '@/types/continent';
import { useDebouncedCallback } from 'use-debounce';
import { useEffect, useState } from 'react';

interface CityGridHeaderDesktopProps {
  setSortOrder: (value: 'asc' | 'desc') => void;
  sortOrder: 'asc' | 'desc';
  setToggleView: (value: boolean) => void;
  setContinentFilter: (value: string) => void;
  continentFilter: string;
  populationRange: number[];
  setPopulationRange: (value: number[]) => void;
  toggleView: boolean;
  setSearchTerm: (value: string) => void;
  applyFilter: () => void;
  continents: Continent[];
}

const CityGridHeaderDesktop: React.FC<CityGridHeaderDesktopProps> = ({
  setSortOrder,
  sortOrder,
  setContinentFilter,
  continentFilter,
  populationRange,
  setPopulationRange,
  setToggleView,
  toggleView,
  setSearchTerm,
  applyFilter,
  continents,
}) => {
  const [open, setOpen] = useState(false);
  const debounce = useDebouncedCallback((value: string) => {
    setSearchTerm(value);
    applyFilter();
  }, 200);

  useEffect(() => {
    if (open) return;
    applyFilter();
  }, [sortOrder, applyFilter, open]);

  return (
    <div className="md:flex hidden items-center space-x-2 w-3/4">
      {/* Search */}
      <Input
        placeholder="Search"
        className="w-full"
        onChange={(e) => {
          debounce(e.target.value);
        }}
      />

      {/* Filters */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button variant="outline">Filters</Button>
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
                  {continents.map((continent) => (
                    <SelectItem key={continent.name} value={continent.name}>
                      {continent.name}
                    </SelectItem>
                  ))}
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
              <Button variant="default" onClick={() => applyFilter()}>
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

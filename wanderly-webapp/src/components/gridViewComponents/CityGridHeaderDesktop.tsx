import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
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
  setSortOrder: (value: 'asc' | 'desc' |'population-asc' | 'population-desc') => void;
  sortOrder: 'asc' | 'desc' | 'population-asc' | 'population-desc';
  setToggleView: (value: boolean) => void;
  setContinentFilter: (value: string) => void;
  continentFilter: string;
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
    <div className="md:flex hidden items-center space-x-2 w-3/4" data-testid="desktop-header">
      {/* Search */}
      <Input
        placeholder="Search"
        className="w-full"
        onChange={(e) => {
          debounce(e.target.value);
        }}
      />
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button variant="outline">Filters</Button>
        </DialogTrigger>
        <DialogContent className=" m-1 sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Filter Options</DialogTitle>
          </DialogHeader>
          <div className="mt-1">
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
      <Select onValueChange={setSortOrder}>
        <SelectTrigger className="m-2 max-w-32">
          <SelectValue placeholder={'Sort By'} />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel> Alphabetic </SelectLabel>
            <SelectItem value="asc"> A to Z </SelectItem>
            <SelectItem value="desc"> Z to A </SelectItem>
            <SelectLabel> Population</SelectLabel>
            <SelectItem value="population-asc">Low to High </SelectItem>
            <SelectItem value="population-desc"> High to Low </SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
      <Button className="m-2" onClick={() => setToggleView(!toggleView)}>
        Toggle View
      </Button>
    </div>
  );
};
export { CityGridHeaderDesktop };

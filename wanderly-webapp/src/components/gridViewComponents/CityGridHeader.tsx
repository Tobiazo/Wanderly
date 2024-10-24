import { FaFilter } from 'react-icons/fa6';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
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
import { useMemo, useState } from 'react';
import { useAppDispatch } from '@/redux/hooks';
import { fetchCities } from '@/redux/features/city/citySlice';

interface CityGridHeaderProps {
  setToggleView: (value: boolean) => void;
  toggleView: boolean;
}
const CityGridHeader: React.FC<CityGridHeaderProps> = ({ setToggleView, toggleView }) => {
  const dispatch = useAppDispatch();
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [continent, setContinent] = useState<string | null>(null);
  const [populationRange, setPopulationRange] = useState([0, 50000000]);

  const debounceSearch = useMemo(
    () =>
      debounce((value: string) => {
        setSearchTerm(value);
      }, 500),
    [setSearchTerm],
  );

  const applyFilter = () => {
    dispatch(
      fetchCities({
        minInhabitants: populationRange[0],
        maxInhabitants: populationRange[1],
        sortOrder,
        continent,
        searchTerm,
      }),
    );
  };

  return (
    <>
      <section className="block md:hidden">
        <div className={'flex flex-row items-center space-x-2 w-3/4 my-2'}>
          {/* Search */}
          <Input
            type="query"
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => {
              debounceSearch(e.target.value);
            }}
          />

          <Drawer open={open} onOpenChange={setOpen}>
            <DrawerTrigger asChild>
              <Button>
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
                {/* Sorting */}
                <Select
                  onValueChange={() =>
                    setSortOrder(() => {
                      if (sortOrder === 'asc') return 'desc';
                      else return 'asc';
                    })
                  }
                >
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
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>

              <Separator className="m-1" />

              <div className="py-2">
                {/* Continent Filter */}
                <Select onValueChange={setContinent}>
                  <SelectTrigger className="w-11/12 m-auto">
                    <SelectValue placeholder={continent ? continent : 'Filter by'} />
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
        </div>
      </section>
      <section className="hidden md:block">
        <div className={'flex items-center space-x-2 w-3/4'}>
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
                <Select onValueChange={setContinent}>
                  <SelectTrigger className="mb-4 mt-2">
                    <SelectValue placeholder={continent ? continent : 'Select Continent'} />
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
          <Select
            onValueChange={() => {
              setSortOrder(() => {
                if (sortOrder === 'asc') return 'desc';
                else return 'asc';
              });
            }}
          >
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
      </section>
    </>
  );
};

export { CityGridHeader };

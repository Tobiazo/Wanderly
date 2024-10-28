import { UseFormReturn } from 'react-hook-form';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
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
import { FaFilter } from 'react-icons/fa6';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { DualRangeSlider } from '@/components/ui/slider';
import { useAppDispatch } from '@/redux/hooks';
import { fetchCities } from '@/redux/features/city/citySlice';
import { LoginSchema } from './CityGridHeader';
import { z } from 'zod';

export const MobileGridView = ({
  form,
}: {
  form: UseFormReturn<
    {
      continent: 'none' | 'Africa' | 'Asia' | 'Europe' | 'North America' | 'South America' | 'Oceania';
      sortOrder: 'asc' | 'desc';
      searchTerm: string;
      population: number[];
    },
    unknown,
    undefined
  >;
}) => {
  const [open, setOpen] = useState(false);
  const dispatch = useAppDispatch();
  const onSubmit = ({ population, ...rest }: z.infer<typeof LoginSchema>) => {
    dispatch(
      fetchCities({
        minInhabitants: population[0],
        maxInhabitants: population[1],
        ...rest,
      }),
    );
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-center justify-center gap-2">
        <FormField
          control={form.control}
          name="searchTerm"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input placeholder="Search" {...field} />
              </FormControl>
              <FormDescription className="hidden">Search for a city</FormDescription>
            </FormItem>
          )}
        />
        <Drawer open={open} onOpenChange={setOpen}>
          <DrawerTrigger asChild>
            <Button size="icon">
              <FaFilter />
            </Button>
          </DrawerTrigger>
          <DrawerContent className="flex flex-col gap-2">
            <DrawerHeader>
              <DrawerTitle>Filters and Sorting</DrawerTitle>
              <DrawerDescription>Adjust the filters and sorting to find the perfect city for you.</DrawerDescription>
            </DrawerHeader>
            <Separator className="m-1" />
            <FormField
              control={form.control}
              name="sortOrder"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="hidden">Sort cities</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="w-11/12 m-auto">
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>Alphabetic</SelectLabel>
                        <SelectItem value="asc">A to Z</SelectItem>
                        <SelectItem value="desc">Z to A</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                  <FormDescription></FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Separator className="m-1" />
            <FormField
              control={form.control}
              name="continent"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="hidden">Select continent</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="w-11/12 m-auto">
                        <SelectValue placeholder="Filter by" />
                      </SelectTrigger>
                    </FormControl>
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
                  <FormDescription></FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Separator className="m-1" />
            <FormField
              control={form.control}
              name="population"
              render={({ field }) => (
                <FormItem className="flex flex-col gap-8 mx-6">
                  <FormLabel>Population</FormLabel>
                  <FormControl>
                    <DualRangeSlider
                      className="w-11/12 m-auto"
                      label={(value) => value}
                      value={field.value}
                      onValueChange={field.onChange}
                      min={0}
                      max={50000000}
                      step={1}
                    />
                  </FormControl>
                  <FormDescription></FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DrawerFooter className="pt-2">
              <DrawerClose asChild>
                <Button type="submit">Apply filters</Button>
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </form>
    </Form>
  );
};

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
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { DualRangeSlider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';
import { z } from 'zod';
import { LoginSchema } from './CityGridHeader';
import { useAppDispatch } from '@/redux/hooks';
import { fetchCities } from '@/redux/features/city/citySlice';

export const GridView = ({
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
  const dispatch = useAppDispatch();
  const onSubmit = ({ population, ...rest }: z.infer<typeof LoginSchema>) => {
    console.log(rest);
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

        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline"> Filters </Button>
          </DialogTrigger>
          <DialogContent className=" m-1 sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Filter Options</DialogTitle>
            </DialogHeader>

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
            <Separator className="m-1" />
            <DialogFooter className="sm:justify-start">
              <Button type="submit">Apply filters</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </form>
    </Form>
  );
};

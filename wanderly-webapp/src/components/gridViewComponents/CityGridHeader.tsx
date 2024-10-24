import { useAppDispatch } from '@/redux/hooks';
import { fetchCities } from '@/redux/features/city/citySlice';
import { MobileGridView } from './temp';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { GridView } from './desktemp';
import { Button } from '@/components/ui/button';

interface CityGridHeaderProps {
  setToggleView: React.Dispatch<React.SetStateAction<boolean>>;
}

const FormSchema = z.object({
  term: z.string(),
  sortOrder: z.enum(['asc', 'desc']),
  continent: z.enum(['none', 'Africa', 'Asia', 'Europe', 'North America', 'South America', 'Oceania']),
  population: z.number().array().min(0).max(50000000),
});

const CityGridHeader: React.FC<CityGridHeaderProps> = ({ setToggleView }) => {
  const dispatch = useAppDispatch();

  const onSubmit = () => {
    console.log(form.getValues());
    const { term, population, sortOrder, continent } = form.getValues();
    dispatch(
      fetchCities({
        minInhabitants: population[0],
        maxInhabitants: population[1],
        sortOrder,
        continent,
        searchTerm: term,
      }),
    );
  };

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      term: '',
      sortOrder: 'asc',
      continent: 'none',
      population: [0, 50000000],
    },
  });

  return (
    <>
      <section className="block md:hidden">
        <MobileGridView form={form} onSubmit={() => onSubmit()} />
      </section>
      <section className="hidden md:flex gap-4 items-center">
        <GridView form={form} onSubmit={() => onSubmit()} />
        <Button
          onClick={() => {
            setToggleView((prev) => !prev);
          }}
        >
          Toggle view
        </Button>
      </section>
    </>
  );
};

export { CityGridHeader };

import { MobileGridView } from './temp';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { GridView } from './desktemp';
import { Button } from '@/components/ui/button';

interface CityGridHeaderProps {
  setToggleView: React.Dispatch<React.SetStateAction<boolean>>;
}

export const LoginSchema = z.object({
  searchTerm: z.string(),
  sortOrder: z.enum(['asc', 'desc']),
  continent: z.enum(['none', 'Africa', 'Asia', 'Europe', 'North America', 'South America', 'Oceania']),
  population: z.number().array().min(0).max(50000000),
});

const CityGridHeader: React.FC<CityGridHeaderProps> = ({ setToggleView }) => {
  const form = useForm<z.infer<typeof LoginSchema>>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      searchTerm: '',
      sortOrder: 'asc',
      continent: 'none',
      population: [0, 50000000],
    },
  });

  return (
    <>
      <section className="block md:hidden">
        <MobileGridView form={form} />
      </section>
      <section className="hidden md:flex gap-4 items-center">
        <GridView form={form} />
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

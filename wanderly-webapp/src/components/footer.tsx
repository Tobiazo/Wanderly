import { HandHeart } from 'lucide-react';
import { cn } from '@/lib/utils';

const Footer = ({ className }: { className?: string }) => {
  return (
    <footer className={cn('bg-black flex flex-row items-center justify-center h-40 text-white', className)}>
      <p className="text-xl mr-2 text-center">Made with</p>
      <HandHeart />
    </footer>
  );
};

export default Footer;

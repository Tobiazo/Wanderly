import { HandHeart } from 'lucide-react';
import { cn } from '@/lib/utils';

const Footer = ({ className }: { className?: string }) => {
  return (
    <div className={cn('bg-black flex flex-row items-center justify-center h-40 text-white', className)}>
      <p className="text-xl font-outfit mr-2 text-center">Made with</p>
      <HandHeart />
    </div>
  );
};

export default Footer;

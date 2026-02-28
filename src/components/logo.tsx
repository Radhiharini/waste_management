import { Recycle } from 'lucide-react';

const Logo = () => (
  <div className="flex items-center gap-2">
    <div className="p-1.5 bg-primary rounded-lg text-primary-foreground">
      <Recycle className="w-5 h-5" />
    </div>
    <span className="font-headline text-xl font-bold tracking-tight text-primary">
      EcoShift
    </span>
  </div>
);

export default Logo;

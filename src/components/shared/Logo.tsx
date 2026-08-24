import { brand } from '@/data/config';
import { useNavigate } from 'react-router-dom';
interface LogoProps {
  showTagline?: boolean;
}

export function Logo({ showTagline }: LogoProps) {
  const navigate = useNavigate();
  return (
    <div className="flex cursor-pointer items-center gap-2.5" onClick={() => navigate('/')}>
      <img
        className="size-[30px] shrink-0 object-contain"
        src="/images/logo-img.png"
        alt={brand.name}
      />
      <div className="flex flex-col leading-tight">
        <span className="text-[15px] font-bold">{brand.name}</span>
        {showTagline && <span className="text-[11px] text-text-fainter">API Reference</span>}
      </div>
    </div>
  );
}

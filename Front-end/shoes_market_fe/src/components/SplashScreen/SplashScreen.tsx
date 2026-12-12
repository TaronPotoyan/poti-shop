import { cn } from '@/helpers/cn';
import { brand } from '@/config/brand';
import potiLogoFull from '@/assets/logo/potiLogo.png';
import { useSplashScreen } from './hooks/useSplashScreen';
import './SplashScreen.css';

export const SplashScreen = () => {
  const { phase, skip } = useSplashScreen();

  if (phase === 'done') return null;

  return (
    <div
      className={cn('splashScreen', phase === 'exit' && 'splashScreen--exit')}
      role="presentation"
      onClick={skip}
      aria-hidden="true"
    >
      <div className="splashPanel splashPanel--brand" />
      <div className="splashPanel splashPanel--dark" />
      <div className="splashContent">
        <div className="splashLogo">
          <img
            src={potiLogoFull}
            alt={brand.fullName}
            className="splashLogoImage"
          />
          <span className="splashShine" />
        </div>
        <div className="splashProgress">
          <div className="splashProgressBar" />
        </div>
      </div>
    </div>
  );
};

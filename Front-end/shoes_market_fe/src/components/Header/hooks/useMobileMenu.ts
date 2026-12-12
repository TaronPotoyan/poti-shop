import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

export const useMobileMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const [lastLocationKey, setLastLocationKey] = useState(location.key);

  if (lastLocationKey !== location.key) {
    setLastLocationKey(location.key);
    setIsOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return {
    isMenuOpen: isOpen,
    openMenu: () => setIsOpen(true),
    closeMenu: () => setIsOpen(false),
  };
};

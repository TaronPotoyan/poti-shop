const avatarSeeds = [
  'Sneaker',
  'Runner',
  'Skater',
  'Hooper',
  'Hiker',
  'Dancer',
  'Walker',
  'Sprinter',
];

export const avatarPresets = avatarSeeds.map(
  (seed) =>
    `https://api.dicebear.com/9.x/notionists/svg?seed=${seed}&backgroundColor=ffd1e8,ffe4f1,f5f5f5`,
);

export const topUpAmounts = [25, 50, 100, 250, 500];

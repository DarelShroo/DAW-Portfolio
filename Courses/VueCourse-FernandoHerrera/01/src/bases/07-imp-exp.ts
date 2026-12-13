import { heroes } from '@/data/heroes';
import type { Hero, Owner } from '@/data/heroes';

export const getHeroById = (id: number): Hero | undefined => {
  return heroes.find((hero) => hero.id === id);
};

export const getHeroesByOwner = (owner: Owner): Hero[] => {
  return heroes.filter((hero) => hero.owner === owner);
};

console.log(getHeroById(1));
console.log(getHeroesByOwner('DC'));

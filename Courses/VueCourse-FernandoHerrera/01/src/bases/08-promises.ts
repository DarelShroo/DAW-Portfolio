import type { Hero } from '@/data/heroes';
import { getHeroById } from './07-imp-exp';

const getHeroByIdAsync = (id: number): Promise<Hero> => {
  return new Promise<Hero>((resolve, reject) => {
    setTimeout(() => {
      const hero = getHeroById(id);

      return hero ? resolve(hero) : reject(new Error(`Hero with id ${id} not found`));
    }, 1000);
  });
};

getHeroByIdAsync(1)
  .then((hero) => {
    console.log(hero);
  })
  .catch(alert);

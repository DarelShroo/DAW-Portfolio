import axios from 'axios';
import type { HeroResponse } from '../interfaces/hero.response';
export const heroes = axios.create({
  baseURL: 'https://run.mocky.io/v3/cbec4c42-49ae-4fca-8ea8-d12cbc4058bc',
});

export const hero = heroes
  .get<HeroResponse>('')
  .then((res) => res.data)
  .catch((err) => console.log(err));

console.log(hero);
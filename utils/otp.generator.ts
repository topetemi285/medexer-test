import { gen } from 'n-digit-token';

export function generateToken(len: number) {
  return gen(len);
}

export const person = {
  name: "Fernando",
  lastName: "Herrera",
  age: 23,
  address: {
    city: "Miami",
    country: "USA",
  },
} //as const;

//const person2 =  {...person, address: {...person.address}}
const person2 = structuredClone(person)
person2.lastName = 'Parker'
person2.address.country = 'Mexico'

console.log(person, person2)
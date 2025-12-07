import type { Spende } from './../../types/Spende'
export const useSpenden = () => {
  const state = useState('spenden', () => {
    return [
      {
        name: 'Jonas',
        amount: 200,
      },
      {
        name: 'Peter',
        amount: 600,
      },
      {
        name: 'Julia',
        amount: 120,
      },
      {
        name: 'Uwe',
        amount: 5,
      },
    ]
  })
  const addSpenden = (spende: Spende) => {
    state.value.push(spende)
  }
  return { state, addSpenden }
}

import { genererSalaries } from '../mocks/salarieMock.js'

const salaries = genererSalaries(10)

export function getSalaries() {
    return salaries
}
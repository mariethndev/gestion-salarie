import { fakerFR as faker } from '@faker-js/faker'

export function genererSalaries(nombre) {

    const salaries = []

    for (let i = 0; i < nombre; i++) {

        const salarie = {
            matricule: i + 1,
            prenom: faker.person.firstName(),
            nom: faker.person.lastName(),
            poste: faker.person.jobTitle(),
            contrat: faker.helpers.arrayElement(['CDI', 'CDD', 'Alternance']),
            statut: faker.helpers.arrayElement(['Actif', 'Inactif'])
        }

        salaries.push(salarie)
    }

    return salaries
}
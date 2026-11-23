/**
 * Carga el menú del sitio anterior en Payload.
 * Uso: pnpm seed:menu  (usa la DATABASE_URL de .env; para otra base:
 * DATABASE_URL=... pnpm seed:menu)
 *
 * Es idempotente: si una categoría o un platillo (mismo nombre dentro de la
 * misma categoría) ya existe, no se duplica ni se sobrescribe.
 */
import type { Payload } from 'payload'
import { getPayload } from 'payload'

import config from '@/payload.config'

import { categories, meats, type Category } from './menu-data'

async function seedCategory(payload: Payload, category: Category) {
  const existing = await payload.find({
    collection: 'menu-categories',
    limit: 1,
    where: { name: { equals: category.name } },
  })

  let id: number
  if (existing.docs[0]) {
    const doc = existing.docs[0]
    id = doc.id
    // Solo completa la descripción si estaba vacía; nunca pisa lo editado.
    if (!doc.description && category.description) {
      await payload.update({
        collection: 'menu-categories',
        data: { description: category.description },
        id,
      })
    }
    console.log(`= categoría existente: ${category.name}`)
  } else {
    const created = await payload.create({
      collection: 'menu-categories',
      data: { description: category.description, name: category.name, order: category.order },
    })
    id = created.id
    console.log(`+ categoría creada: ${category.name}`)
  }

  let created = 0
  for (const [name, price, description] of category.dishes) {
    const found = await payload.find({
      collection: 'menu-items',
      limit: 1,
      where: { and: [{ name: { equals: name } }, { category: { equals: id } }] },
    })
    if (found.docs[0]) continue

    // Secuencial a propósito: el orden de alta (createdAt) define el orden en el sitio.
    await payload.create({
      collection: 'menu-items',
      data: { category: id, description, name, price },
    })
    created++
  }
  console.log(`  ${created} platillos nuevos de ${category.dishes.length}`)
}

async function main() {
  const payload = await getPayload({ config: await config })

  for (const category of categories) {
    await seedCategory(payload, category)
  }

  const settings = await payload.findGlobal({ slug: 'menu-settings' })
  if (!settings.meats || settings.meats.length === 0) {
    await payload.updateGlobal({ data: { meats }, slug: 'menu-settings' })
    console.log(`+ ${meats.length} carnes`)
  } else {
    console.log('= carnes existentes, sin cambios')
  }

  process.exit(0)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})

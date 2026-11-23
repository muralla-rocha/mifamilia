/**
 * Actualiza precio y descripción de los platillos YA existentes con lo que hay
 * en menu-data.ts. No crea ni borra nada, y no toca imagen ni categoría.
 *
 * Uso:
 *   pnpm update:menu            -> solo muestra los cambios (dry-run)
 *   pnpm update:menu --apply    -> los aplica
 * Para otra base: DATABASE_URL=... pnpm update:menu
 */
import { getPayload } from 'payload'

import config from '@/payload.config'

import { additions, categories, meats, removedDishes } from './menu-data'

const apply = process.argv.includes('--apply')

async function main() {
  const payload = await getPayload({ config: await config })
  console.log(apply ? '== APLICANDO CAMBIOS ==' : '== DRY-RUN (no se escribe nada) ==')

  let changed = 0
  for (const category of categories) {
    const cat = await payload.find({
      collection: 'menu-categories',
      limit: 1,
      where: { name: { equals: category.name } },
    })
    if (!cat.docs[0]) {
      console.log(`? categoría no encontrada: ${category.name}`)
      continue
    }

    for (const [name, price, description] of category.dishes) {
      const found = await payload.find({
        collection: 'menu-items',
        limit: 1,
        where: { and: [{ name: { equals: name } }, { category: { equals: cat.docs[0].id } }] },
      })
      const doc = found.docs[0]
      if (!doc) {
        console.log(`? no existe en la base (no se crea): ${category.name} / ${name}`)
        continue
      }

      const data: { price?: number; description?: string } = {}
      if (doc.price !== price) data.price = price
      if (description !== undefined && (doc.description ?? '') !== description) {
        data.description = description
      }
      if (Object.keys(data).length === 0) continue

      changed++
      const parts = []
      if (data.price !== undefined) parts.push(`precio ${doc.price} -> ${price}`)
      if (data.description !== undefined) parts.push('descripción')
      console.log(`~ ${name}: ${parts.join(', ')}`)
      if (apply) {
        await payload.update({ collection: 'menu-items', data, id: doc.id })
      }
    }
  }

  const categoryId = async (name: string) =>
    (
      await payload.find({
        collection: 'menu-categories',
        limit: 1,
        where: { name: { equals: name } },
      })
    ).docs[0]?.id

  // Platillos a eliminar.
  for (const { category, dish } of removedDishes) {
    const id = await categoryId(category)
    if (!id) continue
    const found = await payload.find({
      collection: 'menu-items',
      limit: 1,
      where: { and: [{ name: { equals: dish[0] } }, { category: { equals: id } }] },
    })
    if (!found.docs[0]) continue
    changed++
    console.log(`- se elimina: ${category} / ${dish[0]}`)
    if (apply) await payload.delete({ collection: 'menu-items', id: found.docs[0].id })
  }

  // Platillos nuevos, acomodados justo después de `after` (por createdAt).
  for (const add of additions) {
    const id = await categoryId(add.category)
    if (!id) continue
    const items = await payload.find({
      collection: 'menu-items',
      limit: 1000,
      pagination: false,
      sort: 'createdAt',
      where: { category: { equals: id } },
    })
    if (items.docs.some((d) => d.name === add.name)) continue
    const index = items.docs.findIndex((d) => d.name === add.after)
    if (index === -1) {
      console.log(`? no se encontró "${add.after}", no se crea ${add.name}`)
      continue
    }
    const prev = new Date(items.docs[index].createdAt).getTime()
    const next = items.docs[index + 1]
      ? new Date(items.docs[index + 1].createdAt).getTime()
      : prev + 2
    const createdAt = new Date(Math.floor((prev + next) / 2)).toISOString()
    changed++
    console.log(`+ se crea: ${add.category} / ${add.name} (${add.price}) después de ${add.after}`)
    if (apply) {
      await payload.create({
        collection: 'menu-items',
        data: {
          category: id,
          createdAt,
          description: add.description,
          name: add.name,
          price: add.price,
        },
      })
    }
  }

  const settings = await payload.findGlobal({ slug: 'menu-settings' })
  if (settings.meats?.length) {
    const next = settings.meats.map((m) => {
      const wanted = meats.find((x) => x.name === m.name)
      return wanted &&
        'sanAnselmoOnly' in m &&
        !!m.sanAnselmoOnly !== !!(wanted as { sanAnselmoOnly?: boolean }).sanAnselmoOnly
        ? { ...m, sanAnselmoOnly: !!(wanted as { sanAnselmoOnly?: boolean }).sanAnselmoOnly }
        : m
    })
    if (JSON.stringify(next) !== JSON.stringify(settings.meats)) {
      console.log('~ carnes: se actualiza sanAnselmoOnly (buche)')
      if (apply) await payload.updateGlobal({ data: { meats: next }, slug: 'menu-settings' })
    }
  }

  console.log(`${changed} platillos con cambios${apply ? ' aplicados' : ' (dry-run)'}`)
  process.exit(0)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})

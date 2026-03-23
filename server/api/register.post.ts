import { eq } from 'drizzle-orm'
import { db } from '~/server/db'
import { users } from '~/server/db/schema'
import { registerSchema } from '~/shared/schemas/auth'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const parsed = registerSchema.parse(body)

  const existing = await db
    .select()
    .from(users)
    .where(eq(users.email, parsed.email))
    .limit(1)

  if (existing.length > 0) {
    throw createError({
      statusCode: 409,
      statusMessage: 'Ya existe una cuenta con ese email'
    })
  }

  const [createdUser] = await db
    .insert(users)
    .values({
      name: parsed.name,
      email: parsed.email,
      passwordHash: await hashPassword(parsed.password)
    })
    .returning()

  await setUserSession(event, {
    user: {
      id: createdUser.id,
      name: createdUser.name,
      email: createdUser.email
    }
  })

  return {
    id: createdUser.id,
    name: createdUser.name,
    email: createdUser.email
  }
})

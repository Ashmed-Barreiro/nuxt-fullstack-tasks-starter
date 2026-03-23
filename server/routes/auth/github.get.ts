import { eq } from 'drizzle-orm'
import { db } from '~/server/db'
import { users } from '~/server/db/schema'

export default defineOAuthGitHubEventHandler({
  config: {
    emailRequired: true
  },
  async onSuccess(event, { user }) {
    const githubId = String(user.id)
    const email = user.email

    if (!email) {
      return sendRedirect(event, '/login?error=github-email')
    }

    const [existingByGithub] = await db
      .select()
      .from(users)
      .where(eq(users.githubId, githubId))
      .limit(1)

    if (existingByGithub) {
      await setUserSession(event, {
        user: {
          id: existingByGithub.id,
          name: existingByGithub.name,
          email: existingByGithub.email
        }
      })

      return sendRedirect(event, '/dashboard')
    }

    const [existingByEmail] = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1)

    if (existingByEmail) {
      const [updatedUser] = await db
        .update(users)
        .set({
          githubId,
          name: user.name || existingByEmail.name
        })
        .where(eq(users.id, existingByEmail.id))
        .returning()

      await setUserSession(event, {
        user: {
          id: updatedUser.id,
          name: updatedUser.name,
          email: updatedUser.email
        }
      })

      return sendRedirect(event, '/dashboard')
    }

    const [createdUser] = await db
      .insert(users)
      .values({
        name: user.name || user.login || 'GitHub User',
        email,
        githubId
      })
      .returning()

    await setUserSession(event, {
      user: {
        id: createdUser.id,
        name: createdUser.name,
        email: createdUser.email
      }
    })

    return sendRedirect(event, '/dashboard')
  },
  onError(event) {
    return sendRedirect(event, '/login?error=github')
  }
})

import { withAuth } from "@workos-inc/authkit-nextjs";
import { authFail, type AuthAdapter, value } from "@gotch/nextsignal";
import type { MoodMapUser } from "@/lib/moodmap/types";
import type { AppServices } from "@/nextsignal/services";

export const authAdapter: AuthAdapter<MoodMapUser> = {
  async currentUser(ctx) {
    try {
      const auth = await withAuth();
      if (!auth.user) return null;

      const services = ctx.services as AppServices;
      return services.users.ensureFromWorkos({
        workosUserId: auth.user.id,
        email: auth.user.email,
        displayName: buildDisplayName(auth.user)
      });
    } catch {
      return null;
    }
  },
  async requireUser(ctx) {
    const user = await this.currentUser?.(ctx);
    return user ? value(user) : authFail("Sign in to use MoodMap.");
  }
};

function buildDisplayName(user: { firstName?: string | null; lastName?: string | null; email: string }) {
  const name = [user.firstName, user.lastName].filter(Boolean).join(" ").trim();
  return name || user.email.split("@")[0] || null;
}

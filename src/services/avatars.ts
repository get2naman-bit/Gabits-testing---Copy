import { supabase } from "@/lib/supabase";

/**
 * Get a random default avatar from the set of 9 default avatars
 * These are the starter avatars assigned to new users
 */
export function getRandomDefaultAvatar(): string {
  // 9 default avatars - you can place these in public/assets/avatars/default/
  // or use any path you prefer for default avatars
  const defaultAvatars = [
    "/assets/avatars/default/avatar-1.png",
    "/assets/avatars/default/avatar-2.png",
    "/assets/avatars/default/avatar-3.png",
    "/assets/avatars/default/avatar-4.png",
    "/assets/avatars/default/avatar-5.png",
    "/assets/avatars/default/avatar-6.png",
    "/assets/avatars/default/avatar-7.png",
    "/assets/avatars/default/avatar-8.png",
    "/assets/avatars/default/avatar-9.png",
  ];
  
  const randomIndex = Math.floor(Math.random() * defaultAvatars.length);
  return defaultAvatars[randomIndex];
}

/**
 * Assign a random default avatar to a user if they don't have one
 */
export async function assignRandomDefaultAvatar(
  userId: string
): Promise<{ ok: boolean; error?: string; avatarPath?: string }> {
  try {
    // Check if user already has an avatar
    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("selected_avatar")
      .eq("id", userId)
      .maybeSingle();

    if (profileError) {
      return { ok: false, error: "Failed to check profile" };
    }

    // If user already has an avatar, don't assign a new one
    if (profile?.selected_avatar) {
      return { ok: true, avatarPath: profile.selected_avatar };
    }

    // Assign random default avatar
    const randomAvatar = getRandomDefaultAvatar();

    const { error: updateError } = await supabase
      .from("profiles")
      .update({
        selected_avatar: randomAvatar,
        updated_at: new Date().toISOString(),
      })
      .eq("id", userId);

    if (updateError) {
      return { ok: false, error: "Failed to assign avatar" };
    }

    return { ok: true, avatarPath: randomAvatar };
  } catch (error: any) {
    return { ok: false, error: error?.message || "Failed to assign avatar" };
  }
}

/**
 * Unlock an avatar pack (silver or gold) for a user
 * Requires: 100 XP for silver, 200 XP for gold
 */
export async function unlockAvatarPack(
  userId: string,
  pack: "silver" | "gold"
): Promise<{ ok: boolean; error?: string }> {
  try {
    // Get current XP
    const { data: balance, error: balanceError } = await supabase
      .from("user_balances")
      .select("xp")
      .eq("user_id", userId)
      .maybeSingle();

    if (balanceError) {
      return { ok: false, error: "Failed to check XP balance" };
    }

    const currentXp = balance?.xp || 0;
    const requiredXp = pack === "silver" ? 100 : 200;

    if (currentXp < requiredXp) {
      return {
        ok: false,
        error: `Insufficient XP. You need ${requiredXp} XP to unlock the ${pack} pack.`,
      };
    }

    // Get current unlocked packs
    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("unlocked_avatar_packs")
      .eq("id", userId)
      .maybeSingle();

    if (profileError) {
      return { ok: false, error: "Failed to load profile" };
    }

    const unlockedPacks = (profile?.unlocked_avatar_packs as string[]) || [];
    
    // Check if already unlocked
    if (unlockedPacks.includes(pack)) {
      return { ok: false, error: `${pack} pack is already unlocked` };
    }

    // Add pack to unlocked list
    const newUnlockedPacks = [...unlockedPacks, pack];

    const { error: updateError } = await supabase
      .from("profiles")
      .update({
        unlocked_avatar_packs: newUnlockedPacks,
        updated_at: new Date().toISOString(),
      })
      .eq("id", userId);

    if (updateError) {
      return { ok: false, error: "Failed to unlock pack" };
    }

    return { ok: true };
  } catch (error: any) {
    return { ok: false, error: error?.message || "Failed to unlock pack" };
  }
}

/**
 * Select an avatar for the user
 */
export async function selectAvatar(
  userId: string,
  avatarPath: string
): Promise<{ ok: boolean; error?: string }> {
  try {
    // Verify the avatar path is valid
    if (!avatarPath) {
      return { ok: false, error: "Invalid avatar path" };
    }

    // Default avatars don't require unlocking
    const isDefaultAvatar = avatarPath.includes("/assets/avatars/default/");
    
    if (!isDefaultAvatar) {
      // For silver/gold avatars, check if pack is unlocked
      if (!avatarPath.includes("/assets/avatars/silver/") && !avatarPath.includes("/assets/avatars/gold/")) {
        return { ok: false, error: "Invalid avatar path" };
      }

      // Extract pack from path
      const pack = avatarPath.includes("/silver/") ? "silver" : "gold";

      // Check if pack is unlocked
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("unlocked_avatar_packs")
        .eq("id", userId)
        .maybeSingle();

      if (profileError) {
        return { ok: false, error: "Failed to load profile" };
      }

      const unlockedPacks = (profile?.unlocked_avatar_packs as string[]) || [];
      
      if (!unlockedPacks.includes(pack)) {
        return { ok: false, error: `You must unlock the ${pack} pack first` };
      }
    }

    // Update selected avatar
    const { error: updateError } = await supabase
      .from("profiles")
      .update({
        selected_avatar: avatarPath,
        updated_at: new Date().toISOString(),
      })
      .eq("id", userId);

    if (updateError) {
      return { ok: false, error: "Failed to select avatar" };
    }

    return { ok: true };
  } catch (error: any) {
    return { ok: false, error: error?.message || "Failed to select avatar" };
  }
}

/**
 * Get unlocked avatar packs for a user
 */
export async function getUnlockedAvatarPacks(
  userId: string
): Promise<string[]> {
  try {
    const { data, error } = await supabase
      .from("profiles")
      .select("unlocked_avatar_packs")
      .eq("id", userId)
      .maybeSingle();

    if (error || !data) {
      return [];
    }

    return (data.unlocked_avatar_packs as string[]) || [];
  } catch {
    return [];
  }
}


import { supabase } from "@/src/lib/supabase";

export type DeviceSettings = {
  device_id: string;
  guard_enabled: boolean;
  notify_email: string | null;
  livestream_enabled?: boolean | null;
};

type DeviceSettingsUpdate = Partial<Omit<DeviceSettings, "device_id">>;

export class DeviceSettingsWriteError extends Error {
  constructor(
    public readonly stage: "update" | "insert",
    public readonly sourceError: unknown
  ) {
    super(`Failed to ${stage} device settings`);
    this.name = "DeviceSettingsWriteError";
  }
}

export function normalizeNotifyEmail(notifyEmail: string | null): string | null {
  const email = notifyEmail?.trim();
  return email ? email : null;
}

export function isValidNotifyEmail(notifyEmail: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(notifyEmail.trim());
}

async function updateOrInsertDeviceSettings(
  deviceId: string,
  values: DeviceSettingsUpdate
): Promise<void> {
  const { data: updatedRows, error: updateError } = await supabase
    .from("device_settings")
    .update(values)
    .eq("device_id", deviceId)
    .select("device_id");

  if (updateError) throw new DeviceSettingsWriteError("update", updateError);
  if (updatedRows && updatedRows.length > 0) return;

  const { error: insertError } = await supabase.from("device_settings").insert({
    device_id: deviceId,
    ...values,
  });

  if (insertError) throw new DeviceSettingsWriteError("insert", insertError);
}

export async function loadDeviceSettings(deviceId: string): Promise<DeviceSettings> {
  const { data, error } = await supabase
    .from("device_settings")
    .select("device_id, guard_enabled, notify_email")
    .eq("device_id", deviceId)
    .maybeSingle();

  if (error) throw error;

  if (!data) {
    return {
      device_id: deviceId,
      guard_enabled: false,
      notify_email: null,
    };
  }

  return data as DeviceSettings;
}

export async function saveDeviceSettings(
  deviceId: string,
  guardEnabled: boolean,
  notifyEmail: string | null
): Promise<void> {
  await updateOrInsertDeviceSettings(deviceId, {
    guard_enabled: !!guardEnabled,
    notify_email: normalizeNotifyEmail(notifyEmail),
  });
}

export async function saveLivestreamEnabled(
  deviceId: string,
  livestreamEnabled: boolean
): Promise<void> {
  await updateOrInsertDeviceSettings(deviceId, {
    livestream_enabled: livestreamEnabled,
  });
}

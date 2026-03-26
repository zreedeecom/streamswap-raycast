import { Clipboard, getPreferenceValues, open, showHUD, showToast, Toast, LaunchProps } from "@raycast/api";
import { lookupLinks, getEntityInfo, OdesliError, Platform } from "./odesli";
import { isValidUrlForPlatform, PLATFORMS } from "./platforms";

interface Preferences {
  defaultAction: "copy" | "open" | "both";
}

interface ConvertArgs {
  url?: string;
}

export async function convertLink(
  props: LaunchProps<{ arguments: ConvertArgs }>,
  sourcePlatformKey: string,
  targetPlatformKey: string,
): Promise<void> {
  const targetPlatform = PLATFORMS[targetPlatformKey];
  const sourcePlatform = PLATFORMS[sourcePlatformKey];

  if (!targetPlatform || !sourcePlatform) {
    await showToast({ style: Toast.Style.Failure, title: "Invalid platform configuration" });
    return;
  }

  // 1. Get URL from argument or clipboard
  let url = props.arguments.url?.trim();

  if (!url) {
    const clipboardText = await Clipboard.readText();
    if (clipboardText && isValidUrlForPlatform(clipboardText.trim(), sourcePlatformKey)) {
      url = clipboardText.trim();
    }
  }

  if (!url) {
    await showHUD(`No ${sourcePlatform.label} link found. Copy a link first or pass it as argument.`);
    return;
  }

  if (!isValidUrlForPlatform(url, sourcePlatformKey)) {
    await showHUD(`That doesn't look like a ${sourcePlatform.label} link.`);
    return;
  }

  // 2. Convert
  await showToast({
    style: Toast.Style.Animated,
    title: "Converting...",
    message: `${sourcePlatform.label} → ${targetPlatform.label}`,
  });

  let targetUrl: string;
  let songInfo: string;

  try {
    const data = await lookupLinks(url);
    const targetLink = data.linksByPlatform[targetPlatform.key as Platform];

    if (!targetLink) {
      await showToast({
        style: Toast.Style.Failure,
        title: "Not Available",
        message: `This track was not found on ${targetPlatform.label}`,
      });
      return;
    }

    targetUrl = targetLink.url;
    const info = getEntityInfo(data);
    songInfo = info ? `${info.title} — ${info.artist}` : "Link converted";
  } catch (error) {
    const message = error instanceof OdesliError ? error.message : "An unexpected error occurred";
    await showToast({ style: Toast.Style.Failure, title: "Conversion Failed", message });
    return;
  }

  // 3. Output based on preferences
  const { defaultAction } = getPreferenceValues<Preferences>();

  if (defaultAction === "copy" || defaultAction === "both") {
    await Clipboard.copy(targetUrl);
  }

  if (defaultAction === "open" || defaultAction === "both") {
    await open(targetUrl);
  }

  const actionLabel = defaultAction === "copy" ? "Copied" : defaultAction === "open" ? "Opened" : "Copied & opened";
  await showHUD(`${actionLabel}: ${songInfo}`);
}

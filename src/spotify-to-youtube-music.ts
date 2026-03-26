import { LaunchProps } from "@raycast/api";
import { convertLink } from "./utils/convert";

export default async function Command(props: LaunchProps<{ arguments: { url?: string } }>) {
  await convertLink(props, "spotify", "youtubeMusic");
}

import type { SmallProject } from "@/lib/model/project";
import { MatchExample } from "../MatchExample";
import { DraftExample } from "../DraftExample";

const previews = {
  tournament: MatchExample,
  post_manager: DraftExample,
};

export function Banner({ id }: Pick<SmallProject, "id">) {
  const Preview = previews[id];
  return <Preview />;
}

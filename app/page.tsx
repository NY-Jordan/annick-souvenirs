import { Experience } from "@/components/Experience";
import { chargerMedias } from "@/lib/medias";

export default async function Page() {
  return <Experience medias={await chargerMedias()} />;
}

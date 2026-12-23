import Grid from "./components/Grid";
import Title from "./components/Title";
import { getArtigos } from "@/app/lib/lib";


export default async function Home() {
  const artigos = await getArtigos();
  return (
    <>
      <Title title="Artigos em destaque"></Title>
      <Grid artigos={artigos}></Grid>
    
    </>
  );
}

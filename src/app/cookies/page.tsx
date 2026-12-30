import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = { title: "Política de cookies", alternates: { canonical: "/cookies" } };

export default function Page() {
  return <LegalPage title="Política de cookies" sections={[
    { title: "Cookies que utiliza esta web", body: <p>Actualmente, ninguna. Esta web no instala cookies propias ni de terceros, por lo que no muestra un aviso de consentimiento.</p> },
    { title: "Si esto cambia", body: <p>Si se incorporan herramientas de análisis, vídeos incrustados u otros servicios, esta página detallará cada cookie, su finalidad y su duración, y se pedirá tu consentimiento antes de activarlas.</p> },
  ]} />;
}

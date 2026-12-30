import type { Metadata } from "next";
import { LegalData } from "@/components/layout/LegalData";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = { title: "Aviso legal", alternates: { canonical: "/aviso-legal" } };

export default function Page() {
  return <LegalPage title="Aviso legal" sections={[
    { title: "Titular de la web", body: <LegalData /> },
    { title: "Uso de la web", body: <p>El acceso a esta web es libre. La información publicada tiene carácter orientativo y no constituye una oferta vinculante ni sustituye el asesoramiento técnico de cada proyecto.</p> },
    { title: "Propiedad intelectual", body: <p>Los textos, imágenes, diseños y marcas de esta web pertenecen a su titular o se utilizan con autorización. No se permite su reproducción sin consentimiento.</p> },
    { title: "Imágenes conceptuales", body: <p>Las imágenes de ambientes son recreaciones digitales. El aspecto real de cada pieza depende del material, el formato y las condiciones del espacio.</p> },
  ]} />;
}

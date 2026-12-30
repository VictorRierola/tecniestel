import type { Metadata } from "next";
import { LegalData } from "@/components/layout/LegalData";
import { LegalPage } from "@/components/layout/LegalPage";
import { Pending } from "@/components/ui/Pending";

export const metadata: Metadata = { title: "Política de privacidad", alternates: { canonical: "/privacidad" } };

export default function Page() {
  return <LegalPage title="Política de privacidad" sections={[
    { title: "Responsable del tratamiento", body: <LegalData /> },
    { title: "Qué datos se recogen", body: <p>Los que escribes en el formulario de presupuesto: nombre, empresa, correo, teléfono y la información de tu proyecto.</p> },
    { title: "Para qué se utilizan", body: <p>Para responder a tu solicitud y preparar el presupuesto. La base legal es tu consentimiento y la aplicación de medidas precontractuales a petición tuya.</p> },
    { title: "Conservación y destinatarios", body: <><p>Plazo de conservación: <Pending>por definir</Pending></p><p>Proveedores con acceso a los datos (correo, CRM, alojamiento): <Pending>por completar</Pending></p></> },
    { title: "Tus derechos", body: <p>Puedes solicitar el acceso, rectificación, supresión, oposición, limitación y portabilidad de tus datos escribiendo al responsable. También puedes reclamar ante la Agencia Española de Protección de Datos.</p> },
  ]} />;
}

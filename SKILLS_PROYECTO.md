# 🚀 Índice de Skills Ideales para el Proyecto

Este documento define el set de habilidades (*skills*) de OpenCode optimizadas para el ciclo de vida de este proyecto (React/Next.js, Supabase, Arquitectura y Seguridad). El agente debe invocar la habilidad exacta según el contexto de la tarea solicitada.

## Cómo se cargan e instalan

`use-skill: <nombre>` **no es un comando real** — es solo la etiqueta de este índice.

- **Cargar** una skill: usar la herramienta `skill` con el nombre exacto (p. ej. `skill: "tdd"`).
- **Instalar** una skill del ecosistema abierto ([skills.sh](https://www.skills.sh/)): `npx skills add <owner/repo> --skill <nombre>`
- **Descubrir** una skill nueva: `npx skills find <búsqueda>`, o cargar la skill `find-skills`.

Solo **18** skills están vendorizadas en `.opencode/skills/`. El resto del índice depende de una instalación local del usuario y no viaja con el repositorio: si una skill no aparece al cargarla, instálala antes de asumir que existe.

## Índice

**Desarrollo** — [1](#-1-desarrollo-frontend-y-ui) Frontend · [2](#-2-base-de-datos-y-backend-tdd) Backend/TDD · [3](#-3-arquitectura-refactorización-y-diagramas) Arquitectura · [27](#-27-deploy-y-plataforma-vercel) Deploy · [28](#-28-descubrimiento-y-gestión-de-skills) Skills · [29](#-29-documentación-y-prosa) Docs

**Seguridad** — [4](#-4-seguridad-y-auditoría-pruebas-abiertas) Auditoría · [5](#-5-seguridad-web-owasp-top-10) Web/OWASP · [6](#-6-seguridad-de-red) Red · [7](#-7-seguridad-en-cloud-awsazuregcp) Cloud · [8](#-8-seguridad-kubernetes-y-contenedores) K8s · [9](#-9-respuesta-a-incidentes-y-forensics) IR · [10](#-10-threat-intelligence-y-threat-hunting) CTI · [11](#-11-análisis-de-malware) Malware · [12](#-12-active-directory-y-dominios) AD · [13](#-13-identidad-y-acceso) Identidad · [14](#-14-criptografía-y-tls) Cripto · [15](#-15-gestión-de-vulnerabilidades) Vulns

**Más** — [16](#-16-detección-y-monitoreo) Detección · [17](#-17-zero-trust) Zero Trust · [18](#-18-supply-chain-y-devsecops) Supply Chain · [19](#-19-red-team-y-purple-team) Red Team · [20](#-20-seguridad-de-iallms) IA/LLM · [21](#-21-seguridad-de-email) Email · [22](#-22-ransomware-y-recuperación) Ransomware · [23](#-23-seguridad-otics) OT/ICS · [24](#-24-compliance-y-gobernanza) Compliance · [25](#-25-seguridad-móvil) Móvil · [26](#-26-backup-y-recuperación) Backup

---

## 🎨 1. Desarrollo Frontend y UI
Usa estas habilidades cuando se trabaje en componentes visuales, optimización de renderizado o maquetación.

* **`vercel-react-best-practices`**
  * **Cuándo usar:** Al crear o refactorizar componentes en React/Next.js, hooks personalizados o problemas de rendimiento.
  * **Comando de activación sugerido:** `use-skill: vercel-react-best-practices`

* **`frontend-design`**
  * **Cuándo usar:** Al diseñar interfaces desde cero o buscar una dirección visual propia (tipografía, color, composición) que no parezca una plantilla.
  * **Comando de activación sugerido:** `use-skill: frontend-design`

* **`web-design-guidelines`**
  * **Cuándo usar:** Al revisar UI ya existente contra las Web Interface Guidelines (diseño, accesibilidad, UX). Devuelve hallazgos en formato `archivo:línea`. Úsala para "revisa mi UI", "audita accesibilidad" o "revisa UX".
  * **Comando de activación sugerido:** `use-skill: web-design-guidelines`

* **`frontend-ui-engineering`**
  * **Cuándo usar:** Al construir o modificar páginas y componentes que deben verse de producción: responsive, accesible (WCAG), con estado bien manejado.
  * **Comando de activación sugerido:** `use-skill: frontend-ui-engineering`

* **`vercel-composition-patterns`**
  * **Cuándo usar:** Al refactorizar componentes con exceso de props booleanas o al diseñar APIs de componentes reutilizables (compound components, context providers, render props).
  * **Comando de activación sugerido:** `use-skill: vercel-composition-patterns`

* **`vercel-react-view-transitions`**
  * **Cuándo usar:** Al animar cambios de ruta, transiciones entre estados o animaciones de entrada/salida con la View Transition API de React.
  * **Comando de activación sugerido:** `use-skill: vercel-react-view-transitions`

* **`vercel-react-native-skills`**
  * **Cuándo usar:** Solo si el proyecto es React Native / Expo: rendimiento de listas, animaciones y módulos nativos.
  * **Comando de activación sugerido:** `use-skill: vercel-react-native-skills`

---

## ⚙️ 2. Base de Datos y Backend (TDD)
Usa estas habilidades al escribir lógica de negocio, interactuar con datos o escribir pruebas automatizadas.

* **`supabase-postgres-best-practices`**
  * **Cuándo usar:** Al diseñar esquemas de bases de datos, escribir funciones RPC, migraciones o estructurar consultas para Supabase.
  * **Comando de activación sugerido:** `use-skill: supabase-postgres-best-practices`

* **`supabase`**
  * **Cuándo usar:** Cualquier tarea que toque Supabase: Database, Auth, Edge Functions, Realtime, Storage, RLS, CLI o MCP.
  * **Comando de activación sugerido:** `use-skill: supabase`

* **`opencode-supabase-guide`**
  * **Cuándo usar:** Al configurar Supabase dentro de OpenCode: elegir proyecto, resolver claves API/anon/secret, URL del proyecto o conectar el MCP.
  * **Comando de activación sugerido:** `use-skill: opencode-supabase-guide`

* **`tdd`**
  * **Cuándo usar:** Al crear pruebas unitarias o de integración, o cuando se requiera asegurar que una función cumpla estrictamente con sus especificaciones antes de codificarla.
  * **Comando de activación sugerido:** `use-skill: tdd`

* **`dotnet-backend-patterns`**
  * **Cuándo usar:** Al construir APIs o servicios en C#/.NET: async/await, inyección de dependencias, EF Core, Dapper, configuración, caché y tests con xUnit.
  * **Comando de activación sugerido:** `use-skill: dotnet-backend-patterns`

* **`dotnet-best-practices`**
  * **Cuándo usar:** Al revisar que el código .NET/C# cumpla las convenciones del proyecto antes de cerrar una tarea.
  * **Comando de activación sugerido:** `use-skill: dotnet-best-practices`

---

## 🏗️ 3. Arquitectura, Refactorización y Diagramas
Usa estas habilidades antes de empezar una funcionalidad compleja o cuando el código se esté volviendo caótico.

* **`improve-codebase-architecture`**
  * **Cuándo usar:** Al solicitar auditorías de código limpio, aplicar principios SOLID o buscar áreas para desacoplar componentes.
  * **Comando de activación sugerido:** `use-skill: improve-codebase-architecture`

* **`architecture-diagrams`** / **`user-flow-diagram`**
  * **Cuándo usar:** Al documentar el sistema, generar flujos visuales en formato Mermaid/SVG o planificar la integración de un nuevo módulo.
  * **Comando de activación sugerido:** `use-skill: architecture-diagrams`

* **`systematic-debugging`**
  * **Cuándo usar:** Ante cualquier bug o test en rojo. Exige investigar la causa raíz antes de proponer un fix y prohíbe parchear síntomas; tras 3 intentos fallidos obliga a cuestionar la arquitectura, no el parche.
  * **Comando de activación sugerido:** `use-skill: systematic-debugging`

* **`verification-before-completion`**
  * **Cuándo usar:** Antes de declarar una tarea terminada, un test en verde o un build OK. Exige evidencia fresca del comando ejecutado. Es la misma regla que el campo "Verificado" de `CONTEXT.md`.
  * **Comando de activación sugerido:** `use-skill: verification-before-completion`

* **`writing-plans`**
  * **Cuándo usar:** Al planificar una funcionalidad de varios pasos antes de escribir código, para no improvisar el orden de implementación.
  * **Comando de activación sugerido:** `use-skill: writing-plans`

* **`code-review`**
  * **Cuándo usar:** Al revisar el diff entre `HEAD` y un punto fijo que indique el usuario. Corre dos ejes en paralelo: conformidad con los estándares del repo y fidelidad al spec original.
  * **Comando de activación sugerido:** `use-skill: code-review`

---

## 🛡️ 4. Seguridad y Auditoría (Pruebas Abiertas)
Usa estas habilidades de manera mandatoria antes de realizar un commit o preparar un despliegue.

* **`security-best-practices`**
  * **Cuándo usar:** Al auditar formularios, revisar políticas de acceso (RLS) en las tablas de la base de datos o verificar que no existan fugas de variables de entorno.
  * **Comando de activación sugerido:** `use-skill: security-best-practices`

* **`owasp-top-10-testing`**
  * **Cuándo usar:** Para pruebas de seguridad mapeadas al OWASP Top 10 (SQLi, XSS, SSRF, broken access control, etc.).
  * **Comando de activación sugerido:** `use-skill: owasp-top-10-testing`

---

## 🔐 5. Seguridad Web (OWASP Top 10)
Usa estas habilidades al realizar pruebas de penetración o auditorías de aplicaciones web.

* **`testing-for-xss-vulnerabilities`**
  * **Cuándo usar:** Al buscar vulnerabilidades de Cross-Site Scripting en formularios, parámetros URL o campos de entrada.
  * **Comando de activación sugerido:** `use-skill: testing-for-xss-vulnerabilities`

* **`exploiting-sql-injection-vulnerabilities`**
  * **Cuándo usar:** Al detectar o explotar inyecciones SQL en endpoints que interactúan con la base de datos.
  * **Comando de activación sugerido:** `use-skill: exploiting-sql-injection-vulnerabilities`

* **`exploiting-server-side-request-forgery`**
  * **Cuándo usar:** Al evaluar si la aplicación permite SSRF (acceso a recursos internos desde el servidor).
  * **Comando de activación sugerido:** `use-skill: exploiting-server-side-request-forgery`

* **`testing-for-broken-access-control`**
  * **Cuándo usar:** Al verificar que los controles de autorización funcionen correctamente (IDOR, privilege escalation).
  * **Comando de activación sugerido:** `use-skill: testing-for-broken-access-control`

* **`testing-for-json-web-token-vulnerabilities`**
  * **Cuándo usar:** Al auditar implementaciones de JWT (alg confusion, weak signing, exfiltration).
  * **Comando de activación sugerido:** `use-skill: testing-for-json-web-token-vulnerabilities`

* **`testing-oauth2-implementation-flaws`**
  * **Cuándo usar:** Al revisar flujos OAuth2/OPENID Connect por bypasses o token leakage.
  * **Comando de activación sugerido:** `use-skill: testing-oauth2-implementation-flaws`

* **`testing-api-security-with-owasp-top-10`**
  * **Cuándo usar:** Al evaluar APIs contra el OWASP API Security Top 10.
  * **Comando de activación sugerido:** `use-skill: testing-api-security-with-owasp-top-10`

* **`conducting-api-security-testing`**
  * **Cuándo usar:** Para pruebas completas de seguridad en endpoints REST/GraphQL.
  * **Comando de activación sugerido:** `use-skill: conducting-api-security-testing`

* **`testing-cors-misconfiguration`**
  * **Cuándo usar:** Al verificar políticas CORS por bypasses o acceso no autorizado.
  * **Comando de activación sugerido:** `use-skill: testing-cors-misconfiguration`

* **`exploiting-insecure-deserialization`**
  * **Cuándo usar:** Al detectar deserialización insegura de objetos (Java, PHP, .NET).
  * **Comando de activación sugerido:** `use-skill: exploiting-insecure-deserialization`

* **`testing-for-open-redirect-vulnerabilities`**
  * **Cuándo usar:** Al buscar redirecciones abiertas para phishing o token theft.
  * **Comando de activación sugerido:** `use-skill: testing-for-open-redirect-vulnerabilities`

* **`exploiting-idor-vulnerabilities`**
  * **Cuándo usar:** Al probar acceso no autorizado a recursos de otros usuarios.
  * **Comando de activación sugerido:** `use-skill: exploiting-idor-vulnerabilities`

* **`exploiting-http-request-smuggling`**
  * **Cuándo usar:** Al detectar diferencias en el parsing HTTP entre frontend/backend.
  * **Comando de activación sugerido:** `use-skill: exploiting-http-request-smuggling`

* **`performing-web-application-penetration-test`**
  * **Cuándo usar:** Para una auditoría completa de seguridad en aplicaciones web.
  * **Comando de activación sugerido:** `use-skill: performing-web-application-penetration-test`

* **`performing-web-application-scanning-with-nikto`**
  * **Cuándo usar:** Para escaneo automatizado de vulnerabilidades conocidas en web servers.
  * **Comando de activación sugerido:** `use-skill: performing-web-application-scanning-with-nikto`

* **`testing-for-business-logic-vulnerabilities`**
  * **Cuándo usar:** Al buscar flaws en la lógica de negocio (bypass de restricciones, race conditions).
  * **Comando de activación sugerido:** `use-skill: testing-for-business-logic-vulnerabilities`

* **`performing-ssrf-vulnerability-exploitation`**
  * **Cuándo usar:** Para explotar SSRF y acceder a servicios internos o metadata clouds.
  * **Comando de activación sugerido:** `use-skill: performing-ssrf-vulnerability-exploitation`

* **`performing-content-security-policy-bypass`**
  * **Cuándo usar:** Al evaluar si las políticas CSP pueden ser evadidas.
  * **Comando de activación sugerido:** `use-skill: performing-content-security-policy-bypass`

* **`performing-directory-traversal-testing`**
  * **Cuándo usar:** Al buscar acceso a archivos del sistema mediante path traversal.
  * **Comando de activación sugerido:** `use-skill: performing-directory-traversal-testing`

* **`testing-for-xml-injection-vulnerabilities`**
  * **Cuándo usar:** Al evaluar aplicaciones que procesan XML por XXE o injection.
  * **Comando de activación sugerido:** `use-skill: testing-for-xml-injection-vulnerabilities`

* **`testing-for-sensitive-data-exposure`**
  * **Cuándo usar:** Al revisar si la aplicación expone datos sensibles en respuestas o logs.
  * **Comando de activación sugerido:** `use-skill: testing-for-sensitive-data-exposure`

* **`testing-jwt-token-security`**
  * **Cuándo usar:** Para pruebas específicas de seguridad en implementaciones JWT.
  * **Comando de activación sugerido:** `use-skill: testing-jwt-token-security`

* **`exploiting-oauth-misconfiguration`**
  * **Cuándo usar:** Al explotar configuraciones incorrectas en flujos OAuth.
  * **Comando de activación sugerido:** `use-skill: exploiting-oauth-misconfiguration`

* **`testing-for-xxe-injection-vulnerabilities`**
  * **Cuándo usar:** Al detectar XML External Entity injection en parsers XML.
  * **Comando de activación sugerido:** `use-skill: testing-for-xxe-injection-vulnerabilities`

* **`performing-csrf-attack-simulation`**
  * **Cuándo usar:** Para simular ataques Cross-Site Request Forgery.
  * **Comando de activación sugerido:** `use-skill: performing-csrf-attack-simulation`

* **`testing-mobile-api-authentication`**
  * **Cuándo usar:** Al auditar autenticación en APIs móviles.
  * **Comando de activación sugerido:** `use-skill: testing-mobile-api-authentication`

---

## 🌐 6. Seguridad de Red
Usa estas habilidades al auditar infraestructura de red o analizar tráfico sospechoso.

* **`scanning-network-with-nmap-advanced`**
  * **Cuándo usar:** Para descubrir hosts, puertos y servicios en la red con escaneos avanzados.
  * **Comando de activación sugerido:** `use-skill: scanning-network-with-nmap-advanced`

* **`performing-network-forensics-with-wireshark`**
  * **Cuándo usar:** Al analizar capturas de paquetes para investigar incidentes.
  * **Comando de activación sugerido:** `use-skill: performing-network-forensics-with-wireshark`

* **`analyzing-network-traffic-with-wireshark`**
  * **Cuándo usar:** Para inspeccionar tráfico de red en tiempo real o en capturas guardadas.
  * **Comando de activación sugerido:** `use-skill: analyzing-network-traffic-with-wireshark`

* **`performing-network-traffic-analysis-with-tshark`**
  * **Cuándo usar:** Para análisis de tráfico de red desde línea de comandos.
  * **Comando de activación sugerido:** `use-skill: performing-network-traffic-analysis-with-tshark`

* **`configuring-suricata-for-network-monitoring`**
  * **Cuándo usar:** Al configurar IDS/IPS para monitoreo de red.
  * **Comando de activación sugerido:** `use-skill: configuring-suricata-for-network-monitoring`

* **`configuring-snort-ids-for-intrusion-detection`**
  * **Cuándo usar:** Para configurar reglas de detección de intrusiones con Snort.
  * **Comando de activación sugerido:** `use-skill: configuring-snort-ids-for-intrusion-detection`

* **`detecting-network-scanning-with-ids-signatures`**
  * **Cuándo usar:** Al detectar escaneos de red mediante firmas IDS.
  * **Comando de activación sugerido:** `use-skill: detecting-network-scanning-with-ids-signatures`

* **`performing-network-penetration-test`**
  * **Cuándo usar:** Para pruebas de penetración completas en infraestructura de red.
  * **Comando de activación sugerido:** `use-skill: performing-network-penetration-test`

* **`performing-external-network-penetration-test`**
  * **Cuándo usar:** Para pruebas desde la perspectiva de un atacante externo.
  * **Comando de activación sugerido:** `use-skill: performing-external-network-penetration-test`

* **`configuring-network-segmentation-with-vlans`**
  * **Cuándo usar:** Al implementar segmentación de red con VLANs.
  * **Comando de activación sugerido:** `use-skill: configuring-network-segmentation-with-vlans`

* **`analyzing-network-flow-data-with-netflow`**
  * **Cuándo usar:** Para analizar patrones de tráfico y detectar anomalías.
  * **Comando de activación sugerido:** `use-skill: analyzing-network-flow-data-with-netflow`

* **`performing-dns-enumeration-and-zone-transfer`**
  * **Cuándo usar:** Para enumerar registros DNS y detectar transferencias de zona.
  * **Comando de activación sugerido:** `use-skill: performing-dns-enumeration-and-zone-transfer`

---

## ☁️ 7. Seguridad en Cloud (AWS/Azure/GCP)
Usa estas habilidades al auditar o hardening infraestructura en la nube.

* **`auditing-aws-s3-bucket-permissions`**
  * **Cuándo usar:** Al revisar políticas de acceso a buckets S3 por exposición pública.
  * **Comando de activación sugerido:** `use-skill: auditing-aws-s3-bucket-permissions`

* **`securing-aws-iam-permissions`**
  * **Cuándo usar:** Al implementar least-privilege en roles y políticas IAM.
  * **Comando de activación sugerido:** `use-skill: securing-aws-iam-permissions`

* **`performing-cloud-penetration-testing-with-pacu`**
  * **Cuándo usar:** Para pruebas de penetración en cuentas AWS con PACU.
  * **Comando de activación sugerido:** `use-skill: performing-cloud-penetration-testing-with-pacu`

* **`implementing-cloud-security-posture-management`**
  * **Cuándo usar:** Al configurar CSPM para monitoreo continuo de seguridad.
  * **Comando de activación sugerido:** `use-skill: implementing-cloud-security-posture-management`

* **`detecting-aws-cloudtrail-anomalies`**
  * **Cuándo usar:** Al detectar actividades sospechosas en logs de CloudTrail.
  * **Comando de activación sugerido:** `use-skill: detecting-aws-cloudtrail-anomalies`

* **`detecting-aws-iam-privilege-escalation`**
  * **Cuándo usar:** Al buscar rutas de escalada de privilegios en IAM.
  * **Comando de activación sugerido:** `use-skill: detecting-aws-iam-privilege-escalation`

* **`securing-azure-with-microsoft-defender`**
  * **Cuándo usar:** Al configurar Microsoft Defender for Cloud en Azure.
  * **Comando de activación sugerido:** `use-skill: securing-azure-with-microsoft-defender`

* **`auditing-azure-active-directory-configuration`**
  * **Cuándo usar:** Al auditar configuración de Azure AD/Entra ID.
  * **Comando de activación sugerido:** `use-skill: auditing-azure-active-directory-configuration`

* **`auditing-gcp-iam-permissions`**
  * **Cuándo usar:** Al revisar permisos IAM en proyectos GCP.
  * **Comando de activación sugerido:** `use-skill: auditing-gcp-iam-permissions`

* **`performing-cloud-forensics-investigation`**
  * **Cuándo usar:** Para forensics en entornos cloud (adquisición de evidencia).
  * **Comando de activación sugerido:** `use-skill: performing-cloud-forensics-investigation`

* **`conducting-cloud-incident-response`**
  * **Cuándo usar:** Para responder a incidentes de seguridad en cloud.
  * **Comando de activación sugerido:** `use-skill: conducting-cloud-incident-response`

* **`detecting-cryptomining-in-cloud`**
  * **Cuándo usar:** Al detectar minado no autorizado de criptomonedas en instancias cloud.
  * **Comando de activación sugerido:** `use-skill: detecting-cryptomining-in-cloud`

* **`detecting-compromised-cloud-credentials`**
  * **Cuándo usar:** Al identificar credenciales cloud comprometidas.
  * **Comando de activación sugerido:** `use-skill: detecting-compromised-cloud-credentials`

* **`remediating-s3-bucket-misconfiguration`**
  * **Cuándo usar:** Al corregir configuraciones inseguras en buckets S3.
  * **Comando de activación sugerido:** `use-skill: remediating-s3-bucket-misconfiguration`

---

## 🐳 8. Seguridad Kubernetes y Contenedores
Usa estas habilidades al desplegar o auditar workloads en contenedores.

* **`performing-kubernetes-penetration-testing`**
  * **Cuándo usar:** Para pruebas de penetración en clusters Kubernetes.
  * **Comando de activación sugerido:** `use-skill: performing-kubernetes-penetration-testing`

* **`auditing-kubernetes-cluster-rbac`**
  * **Cuándo usar:** Al revisar políticas RBAC por permisos excesivos.
  * **Comando de activación sugerido:** `use-skill: auditing-kubernetes-cluster-rbac`

* **`scanning-docker-images-with-trivy`**
  * **Cuándo usar:** Para escanear vulnerabilidades en imágenes Docker.
  * **Comando de activación sugerido:** `use-skill: scanning-docker-images-with-trivy`

* **`scanning-container-images-with-grype`**
  * **Cuándo usar:** Alternativa a Trivy para escaneo de vulnerabilidades en imágenes.
  * **Comando de activación sugerido:** `use-skill: scanning-container-images-with-grype`

* **`detecting-container-escape-attempts`**
  * **Cuándo usar:** Al detectar intentos de escape de contenedor al host.
  * **Comando de activación sugerido:** `use-skill: detecting-container-escape-attempts`

* **`implementing-kubernetes-network-policy-with-calico`**
  * **Cuándo usar:** Al implementar network policies para segmentación de pods.
  * **Comando de activación sugerido:** `use-skill: implementing-kubernetes-network-policy-with-calico`

* **`performing-container-security-scanning-with-trivy`**
  * **Cuándo usar:** Para escaneo continuo de seguridad en contenedores.
  * **Comando de activación sugerido:** `use-skill: performing-container-security-scanning-with-trivy`

* **`implementing-rbac-hardening-for-kubernetes`**
  * **Cuándo usar:** Para hardening de políticas RBAC en Kubernetes.
  * **Comando de activación sugerido:** `use-skill: implementing-rbac-hardening-for-kubernetes`

* **`performing-docker-bench-security-assessment`**
  * **Cuándo usar:** Para evaluar la configuración de Docker contra CIS Benchmarks.
  * **Comando de activación sugerido:** `use-skill: performing-docker-bench-security-assessment`

* **`implementing-container-image-minimal-base-with-distroless`**
  * **Cuándo usar:** Al crear imágenes mínimas sin shell para reducir superficie de ataque.
  * **Comando de activación sugerido:** `use-skill: implementing-container-image-minimal-base-with-distroless`

---

## 🚨 9. Respuesta a Incidentes y Forensics
Usa estas habilidades cuando haya un incidente de seguridad activo o se necesite investigar uno pasado.

* **`building-incident-response-playbook`**
  * **Cuándo usar:** Para crear playbooks de respuesta a incidentes antes de que ocurran.
  * **Comando de activación sugerido:** `use-skill: building-incident-response-playbook`

* **`conducting-malware-incident-response`**
  * **Cuándo usar:** Para responder a incidentes de malware (contención, erradicación, recuperación).
  * **Comando de activación sugerido:** `use-skill: conducting-malware-incident-response`

* **`performing-memory-forensics-with-volatility3`**
  * **Cuándo usar:** Para analizar dumps de memoria y extraer artefactos de malware.
  * **Comando de activación sugerido:** `use-skill: performing-memory-forensics-with-volatility3`

* **`performing-endpoint-forensics-investigation`**
  * **Cuándo usar:** Para forensics en estaciones de trabajo o servidores.
  * **Comando de activación sugerido:** `use-skill: performing-endpoint-forensics-investigation`

* **`analyzing-windows-event-logs-in-splunk`**
  * **Cuándo usar:** Para analizar eventos de Windows en Splunk durante investigaciones.
  * **Comando de activación sugerido:** `use-skill: analyzing-windows-event-logs-in-splunk`

* **`building-incident-timeline-with-timesketch`**
  * **Cuándo usar:** Para construir timelines forenses con Timesketch.
  * **Comando de activación sugerido:** `use-skill: building-incident-timeline-with-timesketch`

* **`performing-disk-forensics-investigation`**
  * **Cuándo usar:** Para adquisición y análisis forense de discos.
  * **Comando de activación sugerido:** `use-skill: performing-disk-forensics-investigation`

* **`performing-linux-log-forensics-investigation`**
  * **Cuándo usar:** Para analizar logs de Linux en investigaciones forenses.
  * **Comando de activación sugerido:** `use-skill: performing-linux-log-forensics-investigation`

* **`triaging-security-incident`**
  * **Cuándo usar:** Para clasificar y priorizar alertas de seguridad.
  * **Comando de activación sugerido:** `use-skill: triaging-security-incident`

* **`containing-active-breach`**
  * **Cuándo usar:** Para contener una brecha de seguridad activa.
  * **Comando de activación sugerido:** `use-skill: containing-active-breach`

* **`collecting-volatile-evidence-from-compromised-host`**
  * **Cuándo usar:** Para recopilar evidencia volátil de un host comprometido.
  * **Comando de activación sugerido:** `use-skill: collecting-volatile-evidence-from-compromised-host`

* **`performing-cloud-native-forensics-with-falco`**
  * **Cuándo usar:** Para forensics cloud-native usando Falco.
  * **Comando de activación sugerido:** `use-skill: performing-cloud-native-forensics-with-falco`

---

## 🎯 10. Threat Intelligence y Threat Hunting
Usa estas habilidades para buscar amenazas activas o recopilar inteligencia de seguridad.

* **`analyzing-threat-actor-ttps-with-mitre-attack`**
  * **Cuándo usar:** Para mapear TTPs de actores amenaza al framework MITRE ATT&CK.
  * **Comando de activación sugerido:** `use-skill: analyzing-threat-actor-ttps-with-mitre-attack`

* **`analyzing-threat-actor-ttps-with-mitre-navigator`**
  * **Cuándo usar:** Para visualizar cobertura de ATT&CK con MITRE Navigator.
  * **Comando de activación sugerido:** `use-skill: analyzing-threat-actor-ttps-with-mitre-navigator`

* **`collecting-threat-intelligence-with-misp`**
  * **Cuándo usar:** Para recopilar y compartir inteligencia de amenazas con MISP.
  * **Comando de activación sugerido:** `use-skill: collecting-threat-intelligence-with-misp`

* **`performing-threat-hunting-with-yara-rules`**
  * **Cuándo usar:** Para cazar amenazas usando reglas YARA.
  * **Comando de activación sugerido:** `use-skill: performing-threat-hunting-with-yara-rules`

* **`analyzing-indicators-of-compromise`**
  * **Cuándo usar:** Para analizar IOC (hashes, IPs, dominios) de malware.
  * **Comando de activación sugerido:** `use-skill: analyzing-indicators-of-compromise`

* **`collecting-indicators-of-compromise`**
  * **Cuándo usar:** Para recopilar IOC de fuentes diversas.
  * **Comando de activación sugerido:** `use-skill: collecting-indicators-of-compromise`

* **`analyzing-threat-intelligence-feeds`**
  * **Cuándo usar:** Para procesar feeds de inteligencia de amenazas.
  * **Comando de activación sugerido:** `use-skill: analyzing-threat-intelligence-feeds`

* **`building-threat-intelligence-platform`**
  * **Cuándo usar:** Para implementar una plataforma de threat intelligence.
  * **Comando de activación sugerido:** `use-skill: building-threat-intelligence-platform`

* **`hunting-advanced-persistent-threats`**
  * **Cuándo usar:** Para cazar APTs en la red usando técnicas avanzadas.
  * **Comando de activación sugerido:** `use-skill: hunting-advanced-persistent-threats`

* **`performing-open-source-intelligence-gathering`**
  * **Cuándo usar:** Para recopilar información de fuentes abiertas (OSINT).
  * **Comando de activación sugerido:** `use-skill: performing-open-source-intelligence-gathering`

---

## 🦠 11. Análisis de Malware
Usa estas habilidades al encontrar muestras sospechosas o para entender el comportamiento de malware.

* **`performing-static-malware-analysis-with-pe-studio`**
  * **Cuándo usar:** Para análisis estático de ejecutables Windows con PE Studio.
  * **Comando de activación sugerido:** `use-skill: performing-static-malware-analysis-with-pe-studio`

* **`reverse-engineering-malware-with-ghidra`**
  * **Cuándo usar:** Para ingeniería inversa de malware con Ghidra.
  * **Comando de activación sugerido:** `use-skill: reverse-engineering-malware-with-ghidra`

* **`performing-malware-triage-with-yara`**
  * **Cuándo usar:** Para triage rápido de muestras con reglas YARA.
  * **Comando de activación sugerido:** `use-skill: performing-malware-triage-with-yara`

* **`deobfuscating-powershell-obfuscated-malware`**
  * **Cuándo usar:** Para desofuscar scripts PowerShell maliciosos.
  * **Comando de activación sugerido:** `use-skill: deobfuscating-powershell-obfuscated-malware`

* **`analyzing-malware-behavior-with-cuckoo-sandbox`**
  * **Cuándo usar:** Para análisis dinámico de malware en sandbox.
  * **Comando de activación sugerido:** `use-skill: analyzing-malware-behavior-with-cuckoo-sandbox`

* **`analyzing-ransomware-encryption-mechanisms`**
  * **Cuándo usar:** Para entender los mecanismos de cifrado de ransomware.
  * **Comando de activación sugerido:** `use-skill: analyzing-ransomware-encryption-mechanisms`

* **`analyzing-memory-dumps-with-volatility`**
  * **Cuándo usar:** Para analizar memoria voláil en búsqueda de malware.
  * **Comando de activación sugerido:** `use-skill: analyzing-memory-dumps-with-volatility`

* **`extracting-iocs-from-malware-samples`**
  * **Cuándo usar:** Para extraer IOC de muestras de malware analizadas.
  * **Comando de activación sugerido:** `use-skill: extracting-iocs-from-malware-samples`

* **`reverse-engineering-android-malware-with-jadx`**
  * **Cuándo usar:** Para ingeniería inversa de malware Android con JADX.
  * **Comando de activación sugerido:** `use-skill: reverse-engineering-android-malware-with-jadx`

---

## 🏢 12. Active Directory y Dominios
Usa estas habilidades al auditar o testear entornos de directorio activo.

* **`performing-active-directory-penetration-test`**
  * **Cuándo usar:** Para pruebas de penetración completas en Active Directory.
  * **Comando de activación sugerido:** `use-skill: performing-active-directory-penetration-test`

* **`exploiting-active-directory-with-bloodhound`**
  * **Cuándo usar:** Para mapear rutas de ataque con BloodHound.
  * **Comando de activación sugerido:** `use-skill: exploiting-active-directory-with-bloodhound`

* **`mapping-attack-paths-with-bloodhound-ce`**
  * **Cuándo usar:** Para descubrir caminos de ataque con BloodHound Community Edition.
  * **Comando de activación sugerido:** `use-skill: mapping-attack-paths-with-bloodhound-ce`

* **`detecting-credential-dumping-techniques`**
  * **Cuándo usar:** Para detectar técnicas de dumping de credenciales (Mimikatz, etc.).
  * **Comando de activación sugerido:** `use-skill: detecting-credential-dumping-techniques`

* **`detecting-lateral-movement-in-network`**
  * **Cuándo usar:** Para detectar movimiento lateral entre hosts.
  * **Comando de activación sugerido:** `use-skill: detecting-lateral-movement-in-network`

* **`exploiting-zerologon-vulnerability-cve-2020-1472`**
  * **Cuándo usar:** Para explotar la vulnerabilidad Zerologon en DC.
  * **Comando de activación sugerido:** `use-skill: exploiting-zerologon-vulnerability-cve-2020-1472`

* **`performing-kerberoasting-attack`**
  * **Cuándo usar:** Para ejecutar ataques Kerberoasting contra cuentas de servicio.
  * **Comando de activación sugerido:** `use-skill: performing-kerberoasting-attack`

* **`exploiting-kerberoasting-with-impacket`**
  * **Cuándo usar:** Para explotar Kerberoasting con la herramienta Impacket.
  * **Comando de activación sugerido:** `use-skill: exploiting-kerberoasting-with-impacket`

* **`performing-active-directory-compromise-investigation`**
  * **Cuándo usar:** Para investigar compromisos en Active Directory.
  * **Comando de activación sugerido:** `use-skill: performing-active-directory-compromise-investigation`

* **`detecting-golden-ticket-attacks-in-kerberos-logs`**
  * **Cuándo usar:** Para detectar ataques Golden Ticket en logs de Kerberos.
  * **Comando de activación sugerido:** `use-skill: detecting-golden-ticket-attacks-in-kerberos-logs`

* **`conducting-internal-reconnaissance-with-bloodhound-ce`**
  * **Cuándo usar:** Para reconocimiento interno con BloodHound CE.
  * **Comando de activación sugerido:** `use-skill: conducting-internal-reconnaissance-with-bloodhound-ce`

* **`executing-active-directory-attack-simulation`**
  * **Cuándo usar:** Para simular ataques a AD en entornos controlados.
  * **Comando de activación sugerido:** `use-skill: executing-active-directory-attack-simulation`

* **`performing-active-directory-vulnerability-assessment`**
  * **Cuándo usar:** Para evaluar vulnerabilidades en configuración de AD.
  * **Comando de activación sugerido:** `use-skill: performing-active-directory-vulnerability-assessment`

---

## 🔑 13. Identidad y Acceso
Usa estas habilidades al configurar o auditar mecanismos de autenticación y autorización.

* **`configuring-multi-factor-authentication-with-duo`**
  * **Cuándo usar:** Para implementar MFA con Duo Security.
  * **Comando de activación sugerido:** `use-skill: configuring-multi-factor-authentication-with-duo`

* **`implementing-conditional-access-policies-azure-ad`**
  * **Cuándo usar:** Para implementar políticas de acceso condicional en Azure AD.
  * **Comando de activación sugerido:** `use-skill: implementing-conditional-access-policies-azure-ad`

* **`configuring-oauth2-authorization-flow`**
  * **Cuándo usar:** Para configurar flujos de autorización OAuth2.
  * **Comando de activación sugerido:** `use-skill: configuring-oauth2-authorization-flow`

* **`implementing-privileged-access-management-with-cyberark`**
  * **Cuándo usar:** Para implementar gestión de accesos privilegiados con CyberArk.
  * **Comando de activación sugerido:** `use-skill: implementing-privileged-access-management-with-cyberark`

* **`implementing-passwordless-authentication-with-fido2`**
  * **Cuándo usar:** Para implementar autenticación sin contraseña con FIDO2.
  * **Comando de activación sugerido:** `use-skill: implementing-passwordless-authentication-with-fido2`

* **`configuring-ldap-security-hardening`**
  * **Cuándo usar:** Para hardening de configuración LDAP.
  * **Comando de activación sugerido:** `use-skill: configuring-ldap-security-hardening`

* **`implementing-just-in-time-access-provisioning`**
  * **Cuándo usar:** Para implementar acceso JIT y reducir superficie de ataque.
  * **Comando de activación sugerido:** `use-skill: implementing-just-in-time-access-provisioning`

* **`configuring-active-directory-tiered-model`**
  * **Cuándo usar:** Para implementar el modelo de administración tiered en AD.
  * **Comando de activación sugerido:** `use-skill: configuring-active-directory-tiered-model`

* **`implementing-zero-standing-privilege-with-cyberark`**
  * **Cuándo usar:** Para eliminar privilegios permanentes con CyberArk.
  * **Comando de activación sugerido:** `use-skill: implementing-zero-standing-privilege-with-cyberark`

---

## 🔒 14. Criptografía y TLS
Usa estas habilidades al implementar o auditar comunicaciones seguras.

* **`configuring-tls-1-3-for-secure-communications`**
  * **Cuándo usar:** Para configurar TLS 1.3 en servidores y servicios.
  * **Comando de activación sugerido:** `use-skill: configuring-tls-1-3-for-secure-communications`

* **`performing-ssl-tls-security-assessment`**
  * **Cuándo usar:** Para evaluar la configuración SSL/TLS de servicios.
  * **Comando de activación sugerido:** `use-skill: performing-ssl-tls-security-assessment`

* **`configuring-certificate-authority-with-openssl`**
  * **Cuándo usar:** Para configurar una CA interna con OpenSSL.
  * **Comando de activación sugerido:** `use-skill: configuring-certificate-authority-with-openssl`

* **`implementing-aes-encryption-for-data-at-rest`**
  * **Cuándo usar:** Para implementar cifrado AES para datos en reposo.
  * **Comando de activación sugerido:** `use-skill: implementing-aes-encryption-for-data-at-rest`

* **`performing-cryptographic-audit-of-application`**
  * **Cuándo usar:** Para auditar el uso de criptografía en una aplicación.
  * **Comando de activación sugerido:** `use-skill: performing-cryptographic-audit-of-application`

---

## 📊 15. Gestión de Vulnerabilidades
Usa estas habilidades para escanear, priorizar y remedian vulnerabilidades.

* **`performing-vulnerability-scanning-with-nessus`**
  * **Cuándo usar:** Para escaneo de vulnerabilidades con Nessus.
  * **Comando de activación sugerido:** `use-skill: performing-vulnerability-scanning-with-nessus`

* **`scanning-infrastructure-with-nessus`**
  * **Cuándo usar:** Para escaneo de infraestructura completa con Nessus.
  * **Comando de activación sugerido:** `use-skill: scanning-infrastructure-with-nessus`

* **`implementing-vulnerability-management-with-greenbone`**
  * **Cuándo usar:** Para gestionar vulnerabilidades con Greenbone (OpenVAS).
  * **Comando de activación sugerido:** `use-skill: implementing-vulnerability-management-with-greenbone`

* **`prioritizing-vulnerabilities-with-cvss-scoring`**
  * **Cuándo usar:** Para priorizar vulnerabilidades usando CVSS.
  * **Comando de activación sugerido:** `use-skill: prioritizing-vulnerabilities-with-cvss-scoring`

* **`building-vulnerability-scanning-workflow`**
  * **Cuándo usar:** Para crear workflows de escaneo de vulnerabilidades.
  * **Comando de activación sugerido:** `use-skill: building-vulnerability-scanning-workflow`

* **`performing-authenticated-vulnerability-scan`**
  * **Cuándo usar:** Para escaneos autenticados con mayor profundidad.
  * **Comando de activación sugerido:** `use-skill: performing-authenticated-vulnerability-scan`

* **`performing-endpoint-vulnerability-remediation`**
  * **Cuándo usar:** Para remedian vulnerabilidades en endpoints.
  * **Comando de activación sugerido:** `use-skill: performing-endpoint-vulnerability-remediation`

---

## 🔍 16. Detección y Monitoreo
Usa estas habilidades para detectar amenazas y configurar monitoreo de seguridad.

* **`implementing-siem-use-cases-for-detection`**
  * **Cuándo usar:** Para crear casos de uso de detección en SIEM.
  * **Comando de activación sugerido:** `use-skill: implementing-siem-use-cases-for-detection`

* **`detecting-ransomware-encryption-behavior`**
  * **Cuándo usar:** Para detectar comportamiento de cifrado de ransomware.
  * **Comando de activación sugerido:** `use-skill: detecting-ransomware-encryption-behavior`

* **`implementing-endpoint-detection-with-wazuh`**
  * **Cuándo usar:** Para implementar detección de endpoints con Wazuh.
  * **Comando de activación sugerido:** `use-skill: implementing-endpoint-detection-with-wazuh`

* **`building-detection-rules-with-sigma`**
  * **Cuándo usar:** Para crear reglas de detección con formato Sigma.
  * **Comando de activación sugerido:** `use-skill: building-detection-rules-with-sigma`

* **`detecting-fileless-malware-techniques`**
  * **Cuándo usar:** Para detectar malware sin archivos (fileless).
  * **Comando de activación sugerido:** `use-skill: detecting-fileless-malware-techniques`

* **`detecting-process-injection-techniques`**
  * **Cuándo usar:** Para detectar inyección de procesos maliciosos.
  * **Comando de activación sugerido:** `use-skill: detecting-process-injection-techniques`

* **`detecting-suspicious-powershell-execution`**
  * **Cuándo usar:** Para detectar ejecución sospechosa de PowerShell.
  * **Comando de activación sugerido:** `use-skill: detecting-suspicious-powershell-execution`

* **`detecting-lateral-movement-with-splunk`**
  * **Cuándo usar:** Para detectar movimiento lateral usando Splunk.
  * **Comando de activación sugerido:** `use-skill: detecting-lateral-movement-with-splunk`

* **`detecting-beaconing-patterns-with-zeek`**
  * **Cuándo usar:** Para detectar patrones de beaconing C2 con Zeek.
  * **Comando de activación sugerido:** `use-skill: detecting-beaconing-patterns-with-zeek`

* **`detecting-command-and-control-over-dns`**
  * **Cuándo usar:** Para detectar comunicación C2 sobre DNS.
  * **Comando de activación sugerido:** `use-skill: detecting-command-and-control-over-dns`

* **`detecting-privilege-escalation-attempts`**
  * **Cuándo usar:** Para detectar intentos de escalada de privilegios.
  * **Comando de activación sugerido:** `use-skill: detecting-privilege-escalation-attempts`

* **`detecting-dcsync-attack-in-active-directory`**
  * **Cuándo usar:** Para detectar ataques DCSync en Active Directory.
  * **Comando de activación sugerido:** `use-skill: detecting-dcsync-attack-in-active-directory`

* **`implementing-host-based-intrusion-detection`**
  * **Cuándo usar:** Para implementar HIDS en servidores y endpoints.
  * **Comando de activación sugerido:** `use-skill: implementing-host-based-intrusion-detection`

* **`detecting-business-email-compromise`**
  * **Cuándo usar:** Para detectar suplantación de correo empresarial.
  * **Comando de activación sugerido:** `use-skill: detecting-business-email-compromise`

* **`detecting-spearphishing-with-email-gateway`**
  * **Cuándo usar:** Para detectar spear phishing con gateway de email.
  * **Comando de activación sugerido:** `use-skill: detecting-spearphishing-with-email-gateway`

---

## 🛡️ 17. Zero Trust
Usa estas habilidades al implementar arquitecturas de confianza cero.

* **`implementing-zero-trust-network-access`**
  * **Cuándo usar:** Para implementar acceso de red Zero Trust.
  * **Comando de activación sugerido:** `use-skill: implementing-zero-trust-network-access`

* **`implementing-zero-trust-in-cloud`**
  * **Cuándo usar:** Para implementar Zero Trust en entornos cloud.
  * **Comando de activación sugerido:** `use-skill: implementing-zero-trust-in-cloud`

* **`implementing-beyondcorp-zero-trust-access-model`**
  * **Cuándo usar:** Para implementar el modelo BeyondCorp de Google.
  * **Comando de activación sugerido:** `use-skill: implementing-beyondcorp-zero-trust-access-model`

* **`implementing-microsegmentation-for-zero-trust`**
  * **Cuándo usar:** Para implementar microsegmentación de red.
  * **Comando de activación sugerido:** `use-skill: implementing-microsegmentation-for-zero-trust`

---

## 🔗 18. Supply Chain y DevSecOps
Usa estas habilidades para proteger la cadena de suministro de software.

* **`analyzing-sbom-for-supply-chain-vulnerabilities`**
  * **Cuándo usar:** Para analizar SBOM en busca de dependencias vulnerables.
  * **Comando de activación sugerido:** `use-skill: analyzing-sbom-for-supply-chain-vulnerabilities`

* **`implementing-supply-chain-security-with-in-toto`**
  * **Cuándo usar:** Para implementar seguridad de supply chain con in-toto.
  * **Comando de activación sugerido:** `use-skill: implementing-supply-chain-security-with-in-toto`

* **`securing-github-actions-workflows`**
  * **Cuándo usar:** Para asegurar pipelines de GitHub Actions.
  * **Comando de activación sugerido:** `use-skill: securing-github-actions-workflows`

* **`implementing-infrastructure-as-code-security-scanning`**
  * **Cuándo usar:** Para escanear IaC (Terraform, CloudFormation) por vulnerabilidades.
  * **Comando de activación sugerido:** `use-skill: implementing-infrastructure-as-code-security-scanning`

* **`implementing-secrets-scanning-in-ci-cd`**
  * **Cuándo usar:** Para detectar secretos expuestos en pipelines CI/CD.
  * **Comando de activación sugerido:** `use-skill: implementing-secrets-scanning-in-ci-cd`

* **`scanning-iac-and-images-with-trivy`**
  * **Cuándo usar:** Para escanear IaC e imágenes con Trivy.
  * **Comando de activación sugerido:** `use-skill: scanning-iac-and-images-with-trivy`

---

## 🎮 19. Red Team y Purple Team
Usa estas habilidades para simulaciones de ataque y ejercicios ofensivos.

* **`performing-purple-team-exercise`**
  * **Cuándo usar:** Para ejercicios colaborativos entre equipos rojo y azul.
  * **Comando de activación sugerido:** `use-skill: performing-purple-team-exercise`

* **`performing-red-team-with-covenant`**
  * **Cuándo usar:** Para operaciones Red Team con el framework Covenant.
  * **Comando de activación sugerido:** `use-skill: performing-red-team-with-covenant`

* **`operating-sliver-c2`**
  * **Cuándo usar:** Para operar infraestructura C2 con Sliver.
  * **Comando de activación sugerido:** `use-skill: operating-sliver-c2`

* **`building-c2-infrastructure-with-sliver-framework`**
  * **Cuándo usar:** Para construir infraestructura C2 con Sliver.
  * **Comando de activación sugerido:** `use-skill: building-c2-infrastructure-with-sliver-framework`

* **`hunting-for-cobalt-strike-beacons`**
  * **Cuándo usar:** Para cazar beacons de Cobalt Strike en la red.
  * **Comando de activación sugerido:** `use-skill: hunting-for-cobalt-strike-beacons`

* **`performing-lateral-movement-with-wmiexec`**
  * **Cuándo usar:** Para movimiento lateral usando WMI.
  * **Comando de activación sugerido:** `use-skill: performing-lateral-movement-with-wmiexec`

* **`moving-laterally-with-netexec`**
  * **Cuándo usar:** Para movimiento lateral con NetExec ( CrackMapExec ).
  * **Comando de activación sugerido:** `use-skill: moving-laterally-with-netexec`

---

## 🤖 20. Seguridad de IA/LLMs
Usa estas habilidades al desarrollar o auditar aplicaciones con modelos de lenguaje.

* **`detecting-ai-model-prompt-injection-attacks`**
  * **Cuándo usar:** Para detectar inyección de prompts en modelos de IA.
  * **Comando de activación sugerido:** `use-skill: detecting-ai-model-prompt-injection-attacks`

* **`testing-prompt-injection-in-rag-pipelines`**
  * **Cuándo usar:** Para probar inyección de prompts en pipelines RAG.
  * **Comando de activación sugerido:** `use-skill: testing-prompt-injection-in-rag-pipelines`

* **`securing-agentic-ai-tool-invocation`**
  * **Cuándo usar:** Para asegurar la invocación de herramientas en sistemas agentic.
  * **Comando de activación sugerido:** `use-skill: securing-agentic-ai-tool-invocation`

* **`implementing-llm-guardrails-for-security`**
  * **Cuándo usar:** Para implementar guardrails de seguridad en LLMs.
  * **Comando de activación sugerido:** `use-skill: implementing-llm-guardrails-for-security`

* **`red-teaming-llms-with-garak`**
  * **Cuándo usar:** Para Red Teaming de LLMs con Garak.
  * **Comando de activación sugerido:** `use-skill: red-teaming-llms-with-garak`

---

## 📧 21. Seguridad de Email
Usa estas habilidades al investigar phishing o proteger comunicaciones.

* **`investigating-phishing-email-incident`**
  * **Cuándo usar:** Para investigar incidentes de phishing por email.
  * **Comando de activación sugerido:** `use-skill: investigating-phishing-email-incident`

* **`implementing-dmarc-dkim-spf-email-security`**
  * **Cuándo usar:** Para implementar autenticación de email con DMARC/DKIM/SPF.
  * **Comando de activación sugerido:** `use-skill: implementing-dmarc-dkim-spf-email-security`

* **`detecting-business-email-compromise`**
  * **Cuándo usar:** Para detectar suplantación de correo empresarial.
  * **Comando de activación sugerido:** `use-skill: detecting-business-email-compromise`

* **`performing-phishing-simulation-with-gophish`**
  * **Cuándo usar:** Para simular campañas de phishing con GoPhish.
  * **Comando de activación sugerido:** `use-skill: performing-phishing-simulation-with-gophish`

---

## 💀 22. Ransomware y Recuperación
Usa estas habilidades para prevenir, detectar y recuperarse de ransomware.

* **`performing-ransomware-response`**
  * **Cuándo usar:** Para responder activamente a un ataque de ransomware.
  * **Comando de activación sugerido:** `use-skill: performing-ransomware-response`

* **`building-ransomware-playbook-with-cisa-framework`**
  * **Cuándo usar:** Para crear playbooks de ransomware usando el framework CISA.
  * **Comando de activación sugerido:** `use-skill: building-ransomware-playbook-with-cisa-framework`

* **`implementing-ransomware-backup-strategy`**
  * **Cuándo usar:** Para implementar estrategias de backup anti-ransomware.
  * **Comando de activación sugerido:** `use-skill: implementing-ransomware-backup-strategy`

* **`implementing-ransomware-kill-switch-detection`**
  * **Cuándo usar:** Para detectar y activar kill switches contra ransomware.
  * **Comando de activación sugerido:** `use-skill: implementing-ransomware-kill-switch-detection`

* **`hunting-for-webshell-activity`**
  * **Cuándo usar:** Para cazar activity de webshells post-explotación.
  * **Comando de activación sugerido:** `use-skill: hunting-for-webshell-activity`

* **`hunting-for-persistence-mechanisms-in-windows`**
  * **Cuándo usar:** Para cazar mecanismos de persistencia en Windows.
  * **Comando de activación sugerido:** `use-skill: hunting-for-persistence-mechanisms-in-windows`

---

## 🏭 23. Seguridad OT/ICS
Usa estas habilidades para entornos industriales y de control.

* **`performing-ot-network-security-assessment`**
  * **Cuándo usar:** Para evaluar seguridad en redes OT/ICS.
  * **Comando de activación sugerido:** `use-skill: performing-ot-network-security-assessment`

* **`implementing-purdue-model-network-segmentation`**
  * **Cuándo usar:** Para implementar segmentación según el modelo Purdue.
  * **Comando de activación sugerido:** `use-skill: implementing-purdue-model-network-segmentation`

---

## 📋 24. Compliance y Gobernanza
Usa estas habilidades para evaluaciones de cumplimiento normativo.

* **`performing-nist-csf-maturity-assessment`**
  * **Cuándo usar:** Para evaluar madurez contra el NIST Cybersecurity Framework.
  * **Comando de activación sugerido:** `use-skill: performing-nist-csf-maturity-assessment`

* **`conducting-cyber-risk-assessment-with-nist-800-30`**
  * **Cuándo usar:** Para realizar evaluaciones de riesgo con NIST 800-30.
  * **Comando de activación sugerido:** `use-skill: conducting-cyber-risk-assessment-with-nist-800-30`

* **`implementing-pci-dss-compliance-controls`**
  * **Cuándo usar:** Para implementar controles de cumplimiento PCI DSS.
  * **Comando de activación sugerido:** `use-skill: implementing-pci-dss-compliance-controls`

* **`performing-soc2-type2-audit-preparation`**
  * **Cuándo usar:** Para preparar auditorías SOC 2 Tipo II.
  * **Comando de activación sugerido:** `use-skill: performing-soc2-type2-audit-preparation`

---

## 📱 25. Seguridad Móvil
Usa estas habilidades al auditar aplicaciones móviles.

* **`conducting-mobile-app-penetration-test`**
  * **Cuándo usar:** Para pruebas de penetración en apps móviles (iOS/Android).
  * **Comando de activación sugerido:** `use-skill: conducting-mobile-app-penetration-test`

* **`testing-mobile-api-authentication`**
  * **Cuándo usar:** Para auditar autenticación en APIs móviles.
  * **Comando de activación sugerido:** `use-skill: testing-mobile-api-authentication`

---

## 🔧 26. Backup y Recuperación
Usa estas habilidades para proteger y recuperar datos.

* **`validating-backup-integrity-for-recovery`**
  * **Cuándo usar:** Para validar la integridad de backups antes de restaurar.
  * **Comando de activación sugerido:** `use-skill: validating-backup-integrity-for-recovery`

* **`implementing-immutable-backup-with-restic`**
  * **Cuándo usar:** Para implementar backups inmutables con Restic.
  * **Comando de activación sugerido:** `use-skill: implementing-immutable-backup-with-restic`

* **`recovering-from-ransomware-attack`**
  * **Cuándo usar:** Para recuperarse de un ataque de ransomware.
  * **Comando de activación sugerido:** `use-skill: recovering-from-ransomware-attack`

---

## 🚀 27. Deploy y Plataforma (Vercel)
Usa estas habilidades al desplegar el frontend o diagnosticar problemas de plataforma.

* **`deploy-to-vercel`**
  * **Cuándo usar:** Al desplegar la app o el sitio ("deploy my app", "dame el link", "crea un preview").
  * **Comando de activación sugerido:** `use-skill: deploy-to-vercel`

* **`vercel-cli-with-tokens`**
  * **Cuándo usar:** Al operar Vercel CLI con access token en vez de login interactivo: deploy, variables de entorno, proyectos.
  * **Comando de activación sugerido:** `use-skill: vercel-cli-with-tokens`

* **`vercel-optimize`**
  * **Cuándo usar:** Al reducir costos o mejorar rendimiento en un proyecto ya desplegado: invocaciones, build minutes, transferencia, Core Web Vitals.
  * **Comando de activación sugerido:** `use-skill: vercel-optimize`

---

## 🔎 28. Descubrimiento y Gestión de Skills
Usa estas habilidades cuando falte una capacidad o haya que crear una skill nueva.

* **`find-skills`**
  * **Cuándo usar:** Cuando el usuario pregunte "¿cómo hago X?", "¿hay una skill para X?" o quiera extender las capacidades del agente. Consulta el leaderboard de skills.sh antes de improvisar.
  * **Instalación:** `npx skills add https://github.com/vercel-labs/skills --skill find-skills`
  * **Comando de activación sugerido:** `use-skill: find-skills`

* **`skill-creator`**
  * **Cuándo usar:** Para crear, probar y publicar una skill nueva desde el propio agente.
  * **Instalación:** `npx skills add https://github.com/anthropics/skills --skill skill-creator`
  * **Comando de activación sugerido:** `use-skill: skill-creator`

* **`writing-great-skills`**
  * **Cuándo usar:** Al escribir o reescribir el `SKILL.md` de una skill para que sea precisa y no ambigua.
  * **Instalación:** `npx skills add https://github.com/mattpocock/skills --skill writing-great-skills`
  * **Comando de activación sugerido:** `use-skill: writing-great-skills`

---

## 📝 29. Documentación y Prosa
Usa estas habilidades al escribir o revisar documentación, `CONTEXT.md`, `README.md` o guías.

* **`writing-guidelines`**
  * **Cuándo usar:** Al revisar docs o prosa contra las Writing Guidelines ("revisa mis docs", "audita el tono", "revisa esta página").
  * **Comando de activación sugerido:** `use-skill: writing-guidelines`


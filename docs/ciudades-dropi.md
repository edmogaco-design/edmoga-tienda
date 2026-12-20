# Municipios del checkout: Dropi y DIVIPOLA

Datos en `src/lib/ciudades.ts`. Consultados el 2026-12-19:
- **Dropi:** conector, `search_cities` (solo lectura): 1.602 registros, entre municipios y corregimientos.
- **DIVIPOLA del DANE:** [datos.gov.co, conjunto gdxc-w37w](https://www.datos.gov.co/resource/gdxc-w37w.json), actualizado el 2025-01-24: 1.122 municipios y áreas no municipalizadas.

Se cruzaron por código DANE. La tienda ofrece los **1106** que están en las dos listas, con el nombre del DANE (o el más conocido) y guarda el nombre exacto de Dropi para el pedido.

## No están en Dropi (16): no se ofrecen

- El Litoral del San Juan, Chocó (27250)
- El Encanto, Amazonas (91263)
- La Pedrera, Amazonas (91407)
- La Victoria, Amazonas (91430)
- Mirití - Paraná, Amazonas (91460)
- Puerto Alegría, Amazonas (91530)
- Puerto Arica, Amazonas (91536)
- Puerto Santander, Amazonas (91669)
- Tarapacá, Amazonas (91798)
- San Felipe, Guainía (94883)
- Puerto Colombia, Guainía (94884)
- La Guadalupe, Guainía (94885)
- Cacahual, Guainía (94886)
- Pana Pana, Guainía (94887)
- Morichal, Guainía (94888)
- Papunahua, Vaupés (97777)

## Casos especiales

- **Bogotá:** en la tienda es su propio departamento; en Dropi está en Cundinamarca. No se repite en Cundinamarca.
- **Cali:** el DANE la llama "Santiago de Cali" y Dropi "CALI". El servidor acepta los dos nombres.
- **San Andrés y Providencia:** en Dropi el departamento es "ARCHIPIELAGO DE SAN ANDRES" y Providencia es "PROVIDENCIA - ISLA SANTA CATALINA".
- **Corregimientos:** Dropi tiene cerca de 480 (San Antonio de Prado, Rozo…). No se ofrecen: el cliente elige el municipio y escribe el corregimiento en la dirección.
- **Códigos distintos:** San Cristóbal (Bolívar), Santa Rosa (Cauca), Belén de Bajirá y Zona Bananera tienen en Dropi un código que no es el del DANE. Se emparejaron por nombre y departamento.
- **Registros dobles en Dropi:** por ejemplo Agustín Codazzi/CODAZZI o Páez/BELALCAZAR (CA). Se usa el que tiene el nombre del municipio.

## Nombres que no coinciden (106)

| Departamento | DANE | En la tienda | En Dropi |
|---|---|---|---|
| Antioquia | Santa Fé de Antioquia | Santa Fe de Antioquia | SANTAFE DE ANTIOQUIA |
| Antioquia | Argelia | Argelia | ARGELIA (A) |
| Antioquia | Betulia | Betulia | BETULIA (ANT) |
| Antioquia | Donmatías | Donmatías | DON MATIAS |
| Antioquia | Rionegro | Rionegro | RIONEGRO (ANT) |
| Antioquia | San Vicente Ferrer | San Vicente Ferrer | SAN VICENTE |
| Antioquia | Yondó | Yondó | CASABE - YONDO |
| Bogotá D.C. | Bogotá, D.C. | Bogotá | BOGOTA |
| Bolívar | Cartagena de Indias | Cartagena | CARTAGENA |
| Bolívar | Arjona | Arjona | ARJONA B |
| Bolívar | Clemencia | Clemencia | CLEMENCIA B |
| Bolívar | El Guamo | El Guamo | EL GUAMO (B) |
| Bolívar | El Peñón | El Peñón | EL PEÑON (BOL) |
| Bolívar | María la Baja | María la Baja | MARIA LA BAJA B |
| Bolívar | Montecristo | Montecristo | MONTECRISTO BOLIVAR |
| Bolívar | Santa Cruz de Mompox | Mompox | MOMPOS |
| Bolívar | Morales | Morales | MORALES (B) |
| Bolívar | San Cristóbal | San Cristóbal | SAN CRISTOBAL |
| Bolívar | San Fernando | San Fernando | SAN FERNANDO (B) |
| Bolívar | San Martín de Loba | San Martín de Loba | SAN MARTIN DE LOBA |
| Bolívar | Santa Rosa | Santa Rosa | SANTA ROSA DE LIMA |
| Bolívar | Soplaviento | Soplaviento | SOPLAVIENTO B |
| Bolívar | Tiquisio | Tiquisio (Puerto Rico) | PUERTO RICO |
| Bolívar | Turbaco | Turbaco | TURBACO B |
| Boyacá | Briceño | Briceño | BRICEÑO (B) |
| Boyacá | Güicán de la Sierra | Güicán | GUICAN |
| Boyacá | La Victoria | La Victoria | LA VICTORIA (B) |
| Caldas | Belalcázar | Belalcázar | BELALCAZAR (CL) |
| Caldas | San José | San José | SAN JOSE (C) |
| Caquetá | Valparaíso | Valparaíso | VALPARAISO (CAQ) |
| Cauca | Argelia | Argelia | ARGELIA (C) |
| Cauca | Balboa | Balboa | BALBOA (C) |
| Cauca | Bolívar | Bolívar | BOLIVAR (C) |
| Cauca | El Tambo | El Tambo | EL TAMBO (CA) |
| Cauca | López de Micay | López de Micay | MICAY |
| Cauca | Morales | Morales | MORALES (C) |
| Cauca | Patía | Patía (El Bordo) | EL BORDO |
| Cauca | Piendamó - Tunía | Piendamó | PIENDAMO |
| Cauca | Puracé | Puracé (Coconuco) | COCONUCO |
| Cauca | Santa Rosa | Santa Rosa | SANTA ROSA |
| Cauca | Sotará - Paispamba | Sotará (Paispamba) | SOTARA |
| Cesar | Manaure Balcón del Cesar | Manaure | MANAURE (C) |
| Cesar | San Martín | San Martín | SAN MARTIN (C) |
| Córdoba | Buenavista | Buenavista | BUENAVISTA (COR) |
| Córdoba | Chimá | Chimá | CHIMA (C) |
| Córdoba | La Apartada | La Apartada | LA APARTADA Y LA FRONTERA |
| Córdoba | Purísima de la Concepción | Purísima | PURISIMA |
| Cundinamarca | El Colegio | El Colegio (Mesitas) | EL COLEGIO (MESITAS) |
| Cundinamarca | Venecia | Venecia | VENECIA (C) |
| Cundinamarca | San Juan de Rioseco | San Juan de Rioseco | SAN JUAN DE RIO SECO |
| Cundinamarca | Villa de San Diego de Ubaté | Ubaté | UBATE |
| Chocó | Atrato | Atrato (Yuto) | YUTO |
| Chocó | Bahía Solano | Bahía Solano | BAHIA SOLANO MUTIS |
| Chocó | El Cantón del San Pablo | El Cantón del San Pablo | EL CANTÓN DE SAN PABLO |
| Chocó | Nuevo Belén de Bajirá | Belén de Bajirá | BELEN DE BAJIRA |
| Huila | Isnos | Isnos | SAN JOSE DE ISNOS |
| Magdalena | Cerro de San Antonio | Cerro de San Antonio | CERRO SAN ANTONIO |
| Magdalena | Guamal | Guamal | GUAMAL (MAG) |
| Magdalena | Nueva Granada | Nueva Granada | NUEVA GRANADA (M) |
| Magdalena | Pijiño del Carmen | Pijiño del Carmen | PIJIÑO |
| Magdalena | Santa Ana | Santa Ana | SANTA ANA (M) |
| Magdalena | Zona Bananera | Zona Bananera | ZONA BANANERA |
| Meta | Granada | Granada | GRANADA (M) |
| Nariño | Albán | Albán (San José) | SAN JOSE DE ALBAN |
| Nariño | Arboleda | Arboleda (Berruecos) | BERRUECOS |
| Nariño | Córdoba | Córdoba | CORDOBA N |
| Nariño | Cuaspud Carlosama | Cuaspud (Carlosama) | CARLOSAMA |
| Nariño | El Tambo | El Tambo | EL TAMBO (NA) |
| Nariño | La Florida | La Florida | LA FLORIDA (N) |
| Nariño | Los Andes | Los Andes (Sotomayor) | SOTOMAYOR |
| Nariño | Olaya Herrera | Olaya Herrera (Bocas de Satinga) | BOCAS DE SATINGA |
| Nariño | Ricaurte | Ricaurte | RICAURTE (N) |
| Nariño | Santa Bárbara | Santa Bárbara (Iscuandé) | ISCUANDE |
| Nariño | Santacruz | Santacruz | SANTA CRUZ |
| Nariño | San Andrés de Tumaco | Tumaco | TUMACO |
| Norte de Santander | San José de Cúcuta | Cúcuta | CUCUTA |
| Quindío | Armenia | Armenia | ARMENIA (Q) |
| Quindío | Génova | Génova | GENOVA (Q) |
| Santander | Albania | Albania | ALBANIA (S) |
| Santander | California | California | CALIFORNIA (S) |
| Santander | Chima | Chima | CHIMA (S) |
| Santander | Galán | Galán | GALAN (S) |
| Santander | Hato | Hato | HATO (S) |
| Santander | Jordán | Jordán | JORDAN SUBE |
| Santander | Palmar | Palmar | PALMAR (S) |
| Sucre | La Unión | La Unión | LA UNION (S) |
| Sucre | San Luis de Sincé | Sincé | SINCE |
| Sucre | Sucre | Sucre | SUCRE (S) |
| Sucre | Santiago de Tolú | Tolú | TOLU |
| Sucre | San José de Toluviejo | Toluviejo | TOLU VIEJO |
| Tolima | San Sebastián de Mariquita | Mariquita | MARIQUITA |
| Tolima | Villarrica | Villarrica | VILLARRICA (T) |
| Valle del Cauca | Santiago de Cali | Cali | CALI |
| Valle del Cauca | Ansermanuevo | Ansermanuevo | ANSERMA NUEVO |
| Valle del Cauca | Argelia | Argelia | ARGELIA (V) |
| Valle del Cauca | Bolívar | Bolívar | BOLIVAR (V) |
| Valle del Cauca | Guadalajara de Buga | Buga | BUGA |
| Valle del Cauca | Calima | Calima (El Darién) | DARIEN (CALIMA) |
| Valle del Cauca | La Unión | La Unión | LA UNION (V) |
| Valle del Cauca | La Victoria | La Victoria | LA VICTORIA (V) |
| Valle del Cauca | San Pedro | San Pedro | SAN PEDRO(V) |
| Casanare | Villanueva | Villanueva | VILLANUEVA (C) |
| Putumayo | Puerto Leguízamo | Puerto Leguízamo | LEGUIZAMO |
| Putumayo | Valle del Guamuez | Valle del Guamuez (La Hormiga) | LA HORMIGA |
| San Andrés y Providencia | Providencia | Providencia | PROVIDENCIA - ISLA SANTA CATALINA |
| Guainía | Barrancominas | Barrancominas | BARRANCO MINAS |

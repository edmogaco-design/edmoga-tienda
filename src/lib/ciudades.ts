// Municipios de cada departamento para el checkout. Solo se ofrecen los que Dropi reconoce.
// Fuentes: catálogo de ciudades de Dropi (conector, consultado el 2026-12-19) cruzado por código
// DANE con la DIVIPOLA del DANE (datos.gov.co, conjunto gdxc-w37w, actualizado el 2025-01-24).
// Diferencias entre las dos listas: docs/ciudades-dropi.md.
// Va en su propio archivo porque pesa: impórtalo solo desde el checkout o el servidor.
import { normalizarDropi, type Departamento } from "./departamentos";

/**
 * "Nombre" si Dropi lo escribe igual en mayúsculas y sin tildes. Si no,
 * [nombre que ve el cliente, nombre exacto en Dropi, nombre oficial si es otro].
 */
type Fila = string | readonly [nombre: string, dropi: string, oficial?: string];

// La capital va de primera y el resto en orden alfabético.
const MUNICIPIOS: Record<Departamento, readonly Fila[]> = {
  Amazonas: [
    "Leticia", "La Chorrera", "Puerto Nariño",
  ],
  Antioquia: [
    "Medellín", "Abejorral", "Abriaquí", "Alejandría", "Amagá", "Amalfi", "Andes", "Angelópolis", "Angostura",
    "Anorí", "Anzá", "Apartadó", "Arboletes", ["Argelia", "ARGELIA (A)"], "Armenia", "Barbosa", "Bello",
    "Belmira", "Betania", ["Betulia", "BETULIA (ANT)"], "Briceño", "Buriticá", "Cáceres", "Caicedo", "Caldas",
    "Campamento", "Cañasgordas", "Caracolí", "Caramanta", "Carepa", "Carolina", "Caucasia", "Chigorodó",
    "Cisneros", "Ciudad Bolívar", "Cocorná", "Concepción", "Concordia", "Copacabana", "Dabeiba",
    ["Donmatías", "DON MATIAS"], "Ebéjico", "El Bagre", "El Carmen de Viboral", "El Santuario", "Entrerríos",
    "Envigado", "Fredonia", "Frontino", "Giraldo", "Girardota", "Gómez Plata", "Granada", "Guadalupe",
    "Guarne", "Guatapé", "Heliconia", "Hispania", "Itagüí", "Ituango", "Jardín", "Jericó", "La Ceja",
    "La Estrella", "La Pintada", "La Unión", "Liborina", "Maceo", "Marinilla", "Montebello", "Murindó",
    "Mutatá", "Nariño", "Nechí", "Necoclí", "Olaya", "Peñol", "Peque", "Pueblorrico", "Puerto Berrío",
    "Puerto Nare", "Puerto Triunfo", "Remedios", "Retiro", ["Rionegro", "RIONEGRO (ANT)"], "Sabanalarga",
    "Sabaneta", "Salgar", "San Andrés de Cuerquía", "San Carlos", "San Francisco", "San Jerónimo",
    "San José de la Montaña", "San Juan de Urabá", "San Luis", "San Pedro de los Milagros",
    "San Pedro de Urabá", "San Rafael", "San Roque", ["San Vicente Ferrer", "SAN VICENTE"], "Santa Bárbara",
    ["Santa Fe de Antioquia", "SANTAFE DE ANTIOQUIA"], "Santa Rosa de Osos", "Santo Domingo", "Segovia",
    "Sonsón", "Sopetrán", "Támesis", "Tarazá", "Tarso", "Titiribí", "Toledo", "Turbo", "Uramita", "Urrao",
    "Valdivia", "Valparaíso", "Vegachí", "Venecia", "Vigía del Fuerte", "Yalí", "Yarumal", "Yolombó",
    ["Yondó", "CASABE - YONDO"], "Zaragoza",
  ],
  Arauca: [
    "Arauca", "Arauquita", "Cravo Norte", "Fortul", "Puerto Rondón", "Saravena", "Tame",
  ],
  Atlántico: [
    "Barranquilla", "Baranoa", "Campo de la Cruz", "Candelaria", "Galapa", "Juan de Acosta", "Luruaco",
    "Malambo", "Manatí", "Palmar de Varela", "Piojó", "Polonuevo", "Ponedera", "Puerto Colombia", "Repelón",
    "Sabanagrande", "Sabanalarga", "Santa Lucía", "Santo Tomás", "Soledad", "Suan", "Tubará", "Usiacurí",
  ],
  "Bogotá D.C.": [
    ["Bogotá", "BOGOTA", "Bogotá D.C."],
  ],
  Bolívar: [
    ["Cartagena", "CARTAGENA", "Cartagena de Indias"], "Achí", "Altos del Rosario", "Arenal",
    ["Arjona", "ARJONA B"], "Arroyohondo", "Barranco de Loba", "Calamar", "Cantagallo", "Cicuco",
    ["Clemencia", "CLEMENCIA B"], "Córdoba", "El Carmen de Bolívar", ["El Guamo", "EL GUAMO (B)"],
    ["El Peñón", "EL PEÑON (BOL)"], "Hatillo de Loba", "Magangué", "Mahates", "Margarita",
    ["María la Baja", "MARIA LA BAJA B"], ["Mompox", "MOMPOS", "Santa Cruz de Mompox"],
    ["Montecristo", "MONTECRISTO BOLIVAR"], ["Morales", "MORALES (B)"], "Norosí", "Pinillos", "Regidor",
    "Río Viejo", "San Cristóbal", "San Estanislao", ["San Fernando", "SAN FERNANDO (B)"], "San Jacinto",
    "San Jacinto del Cauca", "San Juan Nepomuceno", "San Martín de Loba", "San Pablo", "Santa Catalina",
    ["Santa Rosa", "SANTA ROSA DE LIMA"], "Santa Rosa del Sur", "Simití", ["Soplaviento", "SOPLAVIENTO B"],
    "Talaigua Nuevo", ["Tiquisio (Puerto Rico)", "PUERTO RICO"], ["Turbaco", "TURBACO B"], "Turbaná",
    "Villanueva", "Zambrano",
  ],
  Boyacá: [
    "Tunja", "Almeida", "Aquitania", "Arcabuco", "Belén", "Berbeo", "Betéitiva", "Boavita", "Boyacá",
    ["Briceño", "BRICEÑO (B)"], "Buenavista", "Busbanzá", "Caldas", "Campohermoso", "Cerinza", "Chinavita",
    "Chiquinquirá", "Chíquiza", "Chiscas", "Chita", "Chitaraque", "Chivatá", "Chivor", "Ciénega", "Cómbita",
    "Coper", "Corrales", "Covarachía", "Cubará", "Cucaita", "Cuítiva", "Duitama", "El Cocuy", "El Espino",
    "Firavitoba", "Floresta", "Gachantivá", "Gámeza", "Garagoa", "Guacamayas", "Guateque", "Guayatá",
    ["Güicán", "GUICAN", "Güicán de la Sierra"], "Iza", "Jenesano", "Jericó", "La Capilla", "La Uvita",
    ["La Victoria", "LA VICTORIA (B)"], "Labranzagrande", "Macanal", "Maripí", "Miraflores", "Mongua",
    "Monguí", "Moniquirá", "Motavita", "Muzo", "Nobsa", "Nuevo Colón", "Oicatá", "Otanche", "Pachavita",
    "Páez", "Paipa", "Pajarito", "Panqueba", "Pauna", "Paya", "Paz de Río", "Pesca", "Pisba", "Puerto Boyacá",
    "Quípama", "Ramiriquí", "Ráquira", "Rondón", "Saboyá", "Sáchica", "Samacá", "San Eduardo",
    "San José de Pare", "San Luis de Gaceno", "San Mateo", "San Miguel de Sema", "San Pablo de Borbur",
    "Santa María", "Santa Rosa de Viterbo", "Santa Sofía", "Santana", "Sativanorte", "Sativasur", "Siachoque",
    "Soatá", "Socha", "Socotá", "Sogamoso", "Somondoco", "Sora", "Soracá", "Sotaquirá", "Susacón",
    "Sutamarchán", "Sutatenza", "Tasco", "Tenza", "Tibaná", "Tibasosa", "Tinjacá", "Tipacoque", "Toca",
    "Togüí", "Tópaga", "Tota", "Tununguá", "Turmequé", "Tuta", "Tutazá", "Úmbita", "Ventaquemada",
    "Villa de Leyva", "Viracachá", "Zetaquira",
  ],
  Caldas: [
    "Manizales", "Aguadas", "Anserma", "Aranzazu", ["Belalcázar", "BELALCAZAR (CL)"], "Chinchiná",
    "Filadelfia", "La Dorada", "La Merced", "Manzanares", "Marmato", "Marquetalia", "Marulanda", "Neira",
    "Norcasia", "Pácora", "Palestina", "Pensilvania", "Riosucio", "Risaralda", "Salamina", "Samaná",
    ["San José", "SAN JOSE (C)"], "Supía", "Victoria", "Villamaría", "Viterbo",
  ],
  Caquetá: [
    "Florencia", "Albania", "Belén de los Andaquíes", "Cartagena del Chairá", "Curillo", "El Doncello",
    "El Paujíl", "La Montañita", "Milán", "Morelia", "Puerto Rico", "San José del Fragua",
    "San Vicente del Caguán", "Solano", "Solita", ["Valparaíso", "VALPARAISO (CAQ)"],
  ],
  Casanare: [
    "Yopal", "Aguazul", "Chámeza", "Hato Corozal", "La Salina", "Maní", "Monterrey", "Nunchía", "Orocué",
    "Paz de Ariporo", "Pore", "Recetor", "Sabanalarga", "Sácama", "San Luis de Palenque", "Támara",
    "Tauramena", "Trinidad", ["Villanueva", "VILLANUEVA (C)"],
  ],
  Cauca: [
    "Popayán", "Almaguer", ["Argelia", "ARGELIA (C)"], ["Balboa", "BALBOA (C)"], ["Bolívar", "BOLIVAR (C)"],
    "Buenos Aires", "Cajibío", "Caldono", "Caloto", "Corinto", ["El Tambo", "EL TAMBO (CA)"], "Florencia",
    "Guachené", "Guapi", "Inzá", "Jambaló", "La Sierra", "La Vega", ["López de Micay", "MICAY"], "Mercaderes",
    "Miranda", ["Morales", "MORALES (C)"], "Padilla", "Páez", ["Patía (El Bordo)", "EL BORDO"], "Piamonte",
    ["Piendamó", "PIENDAMO", "Piendamó - Tunía"], "Puerto Tejada", ["Puracé (Coconuco)", "COCONUCO"], "Rosas",
    "San Sebastián", "Santa Rosa", "Santander de Quilichao", "Silvia",
    ["Sotará (Paispamba)", "SOTARA", "Sotará - Paispamba"], "Suárez", "Sucre", "Timbío", "Timbiquí",
    "Toribío", "Totoró", "Villa Rica",
  ],
  Cesar: [
    "Valledupar", "Aguachica", "Agustín Codazzi", "Astrea", "Becerril", "Bosconia", "Chimichagua",
    "Chiriguaná", "Curumaní", "El Copey", "El Paso", "Gamarra", "González", "La Gloria",
    "La Jagua de Ibirico", "La Paz", ["Manaure", "MANAURE (C)", "Manaure Balcón del Cesar"], "Pailitas",
    "Pelaya", "Pueblo Bello", "Río de Oro", "San Alberto", "San Diego", ["San Martín", "SAN MARTIN (C)"],
    "Tamalameque",
  ],
  Chocó: [
    "Quibdó", "Acandí", "Alto Baudó", ["Atrato (Yuto)", "YUTO"], "Bagadó",
    ["Bahía Solano", "BAHIA SOLANO MUTIS"], "Bajo Baudó",
    ["Belén de Bajirá", "BELEN DE BAJIRA", "Nuevo Belén de Bajirá"], "Bojayá", "Carmen del Darién",
    "Cértegui", "Condoto", ["El Cantón del San Pablo", "EL CANTÓN DE SAN PABLO"], "El Carmen de Atrato",
    "Istmina", ["Juradó", "JURADÓ"], ["Lloró", "LLORÓ"], "Medio Atrato", ["Medio Baudó", "MEDIO BAUDÓ"],
    "Medio San Juan", "Nóvita", ["Nuquí", "NUQUÍ"], ["Río Iró", "RÍO IRO"], "Río Quito", "Riosucio",
    "San José del Palmar", ["Sipí", "SIPÍ"], "Tadó", "Unguía", "Unión Panamericana",
  ],
  Córdoba: [
    "Montería", "Ayapel", ["Buenavista", "BUENAVISTA (COR)"], "Canalete", "Cereté", ["Chimá", "CHIMA (C)"],
    "Chinú", "Ciénaga de Oro", "Cotorra", ["La Apartada", "LA APARTADA Y LA FRONTERA"], "Lorica",
    "Los Córdobas", "Momil", "Montelíbano", "Moñitos", "Planeta Rica", "Pueblo Nuevo", "Puerto Escondido",
    "Puerto Libertador", ["Purísima", "PURISIMA", "Purísima de la Concepción"], "Sahagún",
    "San Andrés de Sotavento", "San Antero", "San Bernardo del Viento", "San Carlos", "San José de Uré",
    "San Pelayo", "Tierralta", "Tuchín", "Valencia",
  ],
  Cundinamarca: [
    "Agua de Dios", "Albán", "Anapoima", "Anolaima", "Apulo", "Arbeláez", "Beltrán", "Bituima", "Bojacá",
    "Cabrera", "Cachipay", "Cajicá", "Caparrapí", "Cáqueza", "Carmen de Carupa", "Chaguaní", "Chía",
    "Chipaque", "Choachí", "Chocontá", "Cogua", "Cota", "Cucunubá", "El Colegio (Mesitas)", "El Peñón",
    "El Rosal", "Facatativá", "Fómeque", "Fosca", "Funza", "Fúquene", "Fusagasugá", "Gachalá", "Gachancipá",
    "Gachetá", "Gama", "Girardot", "Granada", "Guachetá", "Guaduas", "Guasca", "Guataquí", "Guatavita",
    "Guayabal de Síquima", "Guayabetal", "Gutiérrez", "Jerusalén", "Junín", "La Calera", "La Mesa",
    "La Palma", "La Peña", "La Vega", "Lenguazaque", "Machetá", "Madrid", "Manta", "Medina", "Mosquera",
    "Nariño", "Nemocón", "Nilo", "Nimaima", "Nocaima", "Pacho", "Paime", "Pandi", "Paratebueno", "Pasca",
    "Puerto Salgar", "Pulí", "Quebradanegra", "Quetame", "Quipile", "Ricaurte", "San Antonio del Tequendama",
    "San Bernardo", "San Cayetano", "San Francisco", ["San Juan de Rioseco", "SAN JUAN DE RIO SECO"],
    "Sasaima", "Sesquilé", "Sibaté", "Silvania", "Simijaca", "Soacha", "Sopó", "Subachoque", "Suesca",
    "Supatá", "Susa", "Sutatausa", "Tabio", "Tausa", "Tena", "Tenjo", "Tibacuy", "Tibirita", "Tocaima",
    "Tocancipá", "Topaipí", "Ubalá", "Ubaque", ["Ubaté", "UBATE", "Villa de San Diego de Ubaté"], "Une",
    "Útica", ["Venecia", "VENECIA (C)"], "Vergara", "Vianí", "Villagómez", "Villapinzón", "Villeta", "Viotá",
    "Yacopí", "Zipacón", "Zipaquirá",
  ],
  Guainía: [
    "Inírida", ["Barrancominas", "BARRANCO MINAS"],
  ],
  Guaviare: [
    "San José del Guaviare", "Calamar", "El Retorno", "Miraflores",
  ],
  Huila: [
    "Neiva", "Acevedo", "Agrado", "Aipe", "Algeciras", "Altamira", "Baraya", "Campoalegre", "Colombia",
    "Elías", "Garzón", "Gigante", "Guadalupe", "Hobo", "Íquira", ["Isnos", "SAN JOSE DE ISNOS"],
    "La Argentina", "La Plata", "Nátaga", "Oporapa", "Paicol", "Palermo", "Palestina", "Pital", "Pitalito",
    "Rivera", "Saladoblanco", "San Agustín", "Santa María", "Suaza", "Tarqui", "Tello", "Teruel", "Tesalia",
    "Timaná", "Villavieja", "Yaguará",
  ],
  "La Guajira": [
    "Riohacha", "Albania", "Barrancas", "Dibulla", "Distracción", "El Molino", "Fonseca", "Hatonuevo",
    "La Jagua del Pilar", "Maicao", "Manaure", "San Juan del Cesar", "Uribia", "Urumita", "Villanueva",
  ],
  Magdalena: [
    "Santa Marta", "Algarrobo", "Aracataca", "Ariguaní", ["Cerro de San Antonio", "CERRO SAN ANTONIO"],
    "Chivolo", "Ciénaga", "Concordia", "El Banco", "El Piñón", "El Retén", "Fundación",
    ["Guamal", "GUAMAL (MAG)"], ["Nueva Granada", "NUEVA GRANADA (M)"], "Pedraza",
    ["Pijiño del Carmen", "PIJIÑO"], "Pivijay", "Plato", "Puebloviejo", "Remolino", "Sabanas de San Ángel",
    "Salamina", "San Sebastián de Buenavista", "San Zenón", ["Santa Ana", "SANTA ANA (M)"],
    "Santa Bárbara de Pinto", "Sitionuevo", "Tenerife", "Zapayán", "Zona Bananera",
  ],
  Meta: [
    "Villavicencio", "Acacías", "Barranca de Upía", "Cabuyaro", "Castilla la Nueva", "Cubarral", "Cumaral",
    "El Calvario", "El Castillo", "El Dorado", "Fuente de Oro", ["Granada", "GRANADA (M)"], "Guamal",
    "La Macarena", "Lejanías", "Mapiripán", "Mesetas", "Puerto Concordia", "Puerto Gaitán", "Puerto Lleras",
    "Puerto López", "Puerto Rico", "Restrepo", "San Carlos de Guaroa", "San Juan de Arama", "San Juanito",
    "San Martín", "Uribe", "Vistahermosa",
  ],
  Nariño: [
    "Pasto", ["Albán (San José)", "SAN JOSE DE ALBAN"], "Aldana", "Ancuya",
    ["Arboleda (Berruecos)", "BERRUECOS"], "Barbacoas", "Belén", "Buesaco", "Chachagüí", "Colón", "Consacá",
    "Contadero", ["Córdoba", "CORDOBA N"], ["Cuaspud (Carlosama)", "CARLOSAMA", "Cuaspud Carlosama"],
    "Cumbal", "Cumbitara", "El Charco", "El Peñol", "El Rosario",
    ["El Tablón de Gómez", "EL TABLÓN DE GOMEZ"], ["El Tambo", "EL TAMBO (NA)"], "Francisco Pizarro", "Funes",
    "Guachucal", "Guaitarilla", ["Gualmatán", "GUALMATÁN"], "Iles", "Imués", "Ipiales", "La Cruz",
    ["La Florida", "LA FLORIDA (N)"], "La Llanada", "La Tola", "La Unión", "Leiva", "Linares",
    ["Los Andes (Sotomayor)", "SOTOMAYOR"], "Magüí", "Mallama", "Mosquera", "Nariño",
    ["Olaya Herrera (Bocas de Satinga)", "BOCAS DE SATINGA"], "Ospina", "Policarpa", "Potosí", "Providencia",
    "Puerres", "Pupiales", ["Ricaurte", "RICAURTE (N)"], "Roberto Payán", "Samaniego", "San Bernardo",
    "San Lorenzo", "San Pablo", "San Pedro de Cartago", "Sandoná", ["Santa Bárbara (Iscuandé)", "ISCUANDE"],
    ["Santacruz", "SANTA CRUZ"], "Sapuyes", "Taminango", "Tangua",
    ["Tumaco", "TUMACO", "San Andrés de Tumaco"], "Túquerres", "Yacuanquer",
  ],
  "Norte de Santander": [
    ["Cúcuta", "CUCUTA", "San José de Cúcuta"], "Ábrego", "Arboledas", "Bochalema", "Bucarasica", "Cáchira",
    "Cácota", "Chinácota", "Chitagá", "Convención", "Cucutilla", "Durania", "El Carmen", "El Tarra",
    "El Zulia", "Gramalote", "Hacarí", "Herrán", "La Esperanza", "La Playa", "Labateca", "Los Patios",
    "Lourdes", "Mutiscua", "Ocaña", "Pamplona", "Pamplonita", "Puerto Santander", "Ragonvalia", "Salazar",
    "San Calixto", "San Cayetano", "Santiago", "Sardinata", "Silos", "Teorama", "Tibú", "Toledo",
    "Villa Caro", "Villa del Rosario",
  ],
  Putumayo: [
    "Mocoa", "Colón", "Orito", "Puerto Asís", "Puerto Caicedo", "Puerto Guzmán",
    ["Puerto Leguízamo", "LEGUIZAMO"], "San Francisco", "San Miguel", "Santiago", "Sibundoy",
    ["Valle del Guamuez (La Hormiga)", "LA HORMIGA"], "Villagarzón",
  ],
  Quindío: [
    ["Armenia", "ARMENIA (Q)"], "Buenavista", "Calarcá", "Circasia", "Córdoba", "Filandia",
    ["Génova", "GENOVA (Q)"], "La Tebaida", "Montenegro", "Pijao", "Quimbaya", "Salento",
  ],
  Risaralda: [
    "Pereira", "Apía", "Balboa", "Belén de Umbría", "Dosquebradas", "Guática", "La Celia", "La Virginia",
    "Marsella", "Mistrató", "Pueblo Rico", "Quinchía", "Santa Rosa de Cabal", "Santuario",
  ],
  "San Andrés y Providencia": [
    "San Andrés", ["Providencia", "PROVIDENCIA - ISLA SANTA CATALINA"],
  ],
  Santander: [
    "Bucaramanga", "Aguada", ["Albania", "ALBANIA (S)"], "Aratoca", "Barbosa", "Barichara", "Barrancabermeja",
    "Betulia", "Bolívar", "Cabrera", ["California", "CALIFORNIA (S)"], "Capitanejo", "Carcasí", "Cepitá",
    "Cerrito", "Charalá", "Charta", ["Chima", "CHIMA (S)"], "Chipatá", "Cimitarra", "Concepción", "Confines",
    "Contratación", "Coromoro", "Curití", "El Carmen de Chucurí", "El Guacamayo", "El Peñón", "El Playón",
    "Encino", "Enciso", "Florián", "Floridablanca", ["Galán", "GALAN (S)"], "Gámbita", "Girón", "Guaca",
    "Guadalupe", "Guapotá", "Guavatá", "Güepsa", ["Hato", "HATO (S)"], "Jesús María",
    ["Jordán", "JORDAN SUBE"], "La Belleza", "La Paz", "Landázuri", "Lebrija", "Los Santos", "Macaravita",
    "Málaga", "Matanza", "Mogotes", "Molagavita", "Ocamonte", "Oiba", "Onzaga", ["Palmar", "PALMAR (S)"],
    "Palmas del Socorro", "Páramo", "Piedecuesta", "Pinchote", "Puente Nacional", "Puerto Parra",
    "Puerto Wilches", "Rionegro", "Sabana de Torres", "San Andrés", "San Benito", "San Gil", "San Joaquín",
    "San José de Miranda", "San Miguel", "San Vicente de Chucurí", "Santa Bárbara", "Santa Helena del Opón",
    "Simacota", "Socorro", "Suaita", "Sucre", "Suratá", "Tona", "Valle de San José", "Vélez", "Vetas",
    "Villanueva", "Zapatoca",
  ],
  Sucre: [
    "Sincelejo", "Buenavista", "Caimito", "Chalán", "Colosó", "Corozal", "Coveñas", "El Roble", "Galeras",
    "Guaranda", ["La Unión", "LA UNION (S)"], "Los Palmitos", "Majagual", "Morroa", "Ovejas", "Palmito",
    "Sampués", "San Benito Abad", "San Juan de Betulia", "San Marcos", "San Onofre", "San Pedro",
    ["Sincé", "SINCE", "San Luis de Sincé"], ["Sucre", "SUCRE (S)"], ["Tolú", "TOLU", "Santiago de Tolú"],
    ["Toluviejo", "TOLU VIEJO", "San José de Toluviejo"],
  ],
  Tolima: [
    "Ibagué", "Alpujarra", "Alvarado", "Ambalema", "Anzoátegui", "Armero", "Ataco", "Cajamarca",
    "Carmen de Apicalá", "Casabianca", "Chaparral", "Coello", "Coyaima", "Cunday", "Dolores", "Espinal",
    "Falan", "Flandes", "Fresno", "Guamo", "Herveo", "Honda", "Icononzo", "Lérida", "Líbano",
    ["Mariquita", "MARIQUITA", "San Sebastián de Mariquita"], "Melgar", "Murillo", "Natagaima", "Ortega",
    "Palocabildo", "Piedras", "Planadas", "Prado", "Purificación", "Rioblanco", "Roncesvalles", "Rovira",
    "Saldaña", "San Antonio", "San Luis", "Santa Isabel", "Suárez", "Valle de San Juan", "Venadillo",
    "Villahermosa", ["Villarrica", "VILLARRICA (T)"],
  ],
  "Valle del Cauca": [
    ["Cali", "CALI", "Santiago de Cali"], "Alcalá", "Andalucía", ["Ansermanuevo", "ANSERMA NUEVO"],
    ["Argelia", "ARGELIA (V)"], ["Bolívar", "BOLIVAR (V)"], "Buenaventura",
    ["Buga", "BUGA", "Guadalajara de Buga"], "Bugalagrande", "Caicedonia",
    ["Calima (El Darién)", "DARIEN (CALIMA)"], "Candelaria", "Cartago", "Dagua", "El Águila", "El Cairo",
    "El Cerrito", "El Dovio", "Florida", "Ginebra", "Guacarí", "Jamundí", "La Cumbre",
    ["La Unión", "LA UNION (V)"], ["La Victoria", "LA VICTORIA (V)"], "Obando", "Palmira", "Pradera",
    "Restrepo", "Riofrío", "Roldanillo", ["San Pedro", "SAN PEDRO(V)"], "Sevilla", "Toro", "Trujillo",
    "Tuluá", "Ulloa", "Versalles", "Vijes", "Yotoco", "Yumbo", "Zarzal",
  ],
  Vaupés: [
    "Mitú", "Carurú", "Pacoa", "Taraira", ["Yavaraté", "YAVARATÉ"],
  ],
  Vichada: [
    "Puerto Carreño", "Cumaribo", "La Primavera", "Santa Rosalía",
  ],
};

export type Ciudad = { nombre: string; dropi: string };

const aCiudad = (f: Fila): Ciudad =>
  typeof f === "string" ? { nombre: f, dropi: normalizarDropi(f) } : { nombre: f[0], dropi: f[1] };

export function ciudadesDe(departamento: Departamento): Ciudad[] {
  return MUNICIPIOS[departamento].map(aCiudad);
}

/**
 * Municipio del departamento, o undefined si no pertenece. Acepta también el nombre de Dropi, el
 * oficial o la parte sin paréntesis, con o sin tildes: "Santiago de Cali", "medellin ", "Patía".
 */
export function buscarCiudad(departamento: Departamento, texto: string): Ciudad | undefined {
  const buscado = normalizarDropi(texto);
  const fila = MUNICIPIOS[departamento].find((f) => {
    const nombres: (string | undefined)[] = typeof f === "string" ? [f] : [...f];
    return [...nombres, nombres[0]?.replace(/ \(.*/, "")].some((n) => n && normalizarDropi(n) === buscado);
  });
  return fila === undefined ? undefined : aCiudad(fila);
}

/** Nombre exacto para Dropi. Una ciudad escrita a mano (pedidos anteriores) se envía normalizada. */
export function ciudadDropi(departamento: Departamento, ciudad: string): string {
  return buscarCiudad(departamento, ciudad)?.dropi ?? normalizarDropi(ciudad);
}

/** Para el registro de ventas: agrega el nombre de Dropi cuando es distinto, para cargar el pedido a mano. */
export function ciudadRegistro(departamento: Departamento, ciudad: string): string {
  const dropi = ciudadDropi(departamento, ciudad);
  return normalizarDropi(ciudad) === normalizarDropi(dropi) ? ciudad : `${ciudad} [Dropi: ${dropi}]`;
}

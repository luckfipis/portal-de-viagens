export interface Destino {
  id: string;
  nome: string;
  pais: string;
  continente: string;
  imagem: string;
  descricao: string;
  descricaoLonga: string;
  destaque: string[];
  melhorEpoca: string;
}

export const destinos: Destino[] = [
  {
    id: "santorini",
    nome: "Santorini",
    pais: "Grécia",
    continente: "Europa",
    imagem: "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800&q=80",
    descricao: "Pôr do sol dourado sobre cúpulas azuis e penhascos deslumbrantes no Mar Egeu.",
    descricaoLonga: "Santorini é uma ilha vulcânica no sul do Mar Egeu, famosa por suas paisagens dramáticas formadas por uma antiga erupção vulcânica. A ilha encanta com suas vilas de casas brancas com cúpulas azuis empoleiradas nos penhascos de Caldera, os famosos pores do sol de Oia, praias de areia negra e vermelha, e uma cena gastronômica sofisticada com vinhos únicos cultivados em solos vulcânicos.",
    destaque: ["Pôr do Sol em Oia", "Passeio de Catamarã", "Vinhedos Vulcânicos", "Praias Exóticas"],
    melhorEpoca: "Maio a Outubro"
  },
  {
    id: "kyoto",
    nome: "Kyoto",
    pais: "Japão",
    continente: "Ásia",
    imagem: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80",
    descricao: "Templos milenares, gueixas e jardins zen onde o tempo parece ter parado.",
    descricaoLonga: "Kyoto foi a capital imperial do Japão por mais de mil anos e preserva a essência da cultura japonesa tradicional como nenhuma outra cidade. Com mais de 1.600 templos budistas e 400 santuários xintoístas, ela é o coração espiritual do país. O distrito de Gion ainda abriga gueixas e geikos, enquanto o bambu de Arashiyama e os torii vermelhos de Fushimi Inari criam cenários inesquecíveis ao longo das estações.",
    destaque: ["Floresta de Bambu", "Templo Kinkaku-ji", "Distrito de Gion", "Festival Gion Matsuri"],
    melhorEpoca: "Março a Maio / Outubro a Novembro"
  },
  {
    id: "machu-picchu",
    nome: "Machu Picchu",
    pais: "Peru",
    continente: "América do Sul",
    imagem: "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=800&q=80",
    descricao: "A cidade perdida dos Incas suspensa entre montanhas cobertas por névoa eterna.",
    descricaoLonga: "Machu Picchu é a mais famosa e bem preservada cidade inca, construída no século XV a 2.430 metros de altitude nos Andes peruanos. Declarada Patrimônio Mundial pela UNESCO e uma das Sete Maravilhas do Mundo Moderno, a cidadela permaneceu escondida do mundo ocidental até 1911. Sua arquitetura extraordinária, integrada perfeitamente à paisagem montanhosa, e os mistérios que ainda a envolvem fazem dela um destino verdadeiramente único.",
    destaque: ["Trilha Inca", "Portão do Sol", "Templo do Sol", "Montanha Huayna Picchu"],
    melhorEpoca: "Abril a Outubro"
  },
  {
    id: "maldivas",
    nome: "Maldivas",
    pais: "Maldivas",
    continente: "Ásia",
    imagem: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80",
    descricao: "Bangalôs sobre águas cristalinas e recifes de coral em um paraíso do Oceano Índico.",
    descricaoLonga: "As Maldivas são um arquipélago de 1.200 ilhas de coral espalhadas pelo Oceano Índico, conhecidas por suas águas turquesa de tirar o fôlego e pela vida marinha extraordinariamente rica. Os resorts de luxo com bangalôs sobre as águas oferecem uma experiência de total imersão na natureza. Snorkeling e mergulho revelam recifes de coral vibrantes habitados por raias-manta, tubarões-baleia e tartarugas marinhas.",
    destaque: ["Bangalô sobre a Água", "Mergulho nos Recifes", "Bioluminescência", "Pesca Tradicional"],
    melhorEpoca: "Novembro a Abril"
  },
  {
    id: "patagonia",
    nome: "Patagônia",
    pais: "Argentina / Chile",
    continente: "América do Sul",
    imagem: "https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=800&q=80",
    descricao: "Geleiras milenares, torres de granito e pradarias infinitas no fim do mundo.",
    descricaoLonga: "A Patagônia é uma das regiões mais remotas e selvagens do planeta, dividida entre Argentina e Chile no extremo sul da América do Sul. Com paisagens que parecem de outro mundo — torres de granito cor de ferrugem, campos de gelo azul-esverdeado, lagos de cor turquesa intensa e florestas de faias avermelhadas — é o destino supremo para os amantes de trekking e natureza intocada.",
    destaque: ["Trekking Torres del Paine", "Glaciar Perito Moreno", "Avistamento de Pumas", "Fim do Mundo em Ushuaia"],
    melhorEpoca: "Outubro a Março"
  },
  {
    id: "marrakech",
    nome: "Marrakech",
    pais: "Marrocos",
    continente: "África",
    imagem: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=800&q=80",
    descricao: "Labirintos de medinas, souks perfumados e riads encantados no coração do Marrocos.",
    descricaoLonga: "Marrakech é uma cidade de contrastes fascinantes onde o antigo e o moderno coexistem em harmonia vibrante. A Medina, Patrimônio Mundial da UNESCO, é um labirinto de ruelas onde souks oferecem especiarias, tecidos e artesanato. A Praça Djemaa el-Fna é palco de contadores de histórias, encantadores de serpentes e músicos ao anoitecer. Os riads — mansões tradicionais com jardins internos — transformam-se em pousadas de luxo sereno.",
    destaque: ["Praça Djemaa el-Fna", "Jardim Majorelle", "Medina e Souks", "Hammam Tradicional"],
    melhorEpoca: "Março a Maio / Setembro a Novembro"
  }
];

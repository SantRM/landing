const site = {
  name: "MOONREAL",
  title: "MOONREAL | Oro con memoria",
  tagline: "del cerro a tu historia",
  description:
    "Un recorrido visual por el origen, la preparación y la transformación del oro hasta convertirse en una pieza con valor emocional."
};

const chapters = [
  {
    number: "01",
    kicker: "Origen",
    title: "El oro no empieza como lujo.",
    body:
      "Antes de brillar sobre la piel, el oro pertenece a la tierra. Su primera forma es irregular, mineral y silenciosa: una presencia escondida entre agua, piedra y sedimento.",
    image: "/images/origin-gold.png",
    alt: "Oro en bruto sobre piedras de rio",
    anchor: "origen"
  },
  {
    number: "02",
    kicker: "Materia",
    title: "La preparación convierte el hallazgo en posibilidad.",
    body:
      "Cada fragmento exige paciencia. Separar, limpiar y reconocer la pureza del material es una manera de leer su memoria antes de llevarlo al taller.",
    image: "/images/prepared-gold.png",
    alt: "Oro preparado a mano en una batea artesanal",
    anchor: "materia"
  },
  {
    number: "03",
    kicker: "Oficio",
    title: "La mano le da forma a lo que la tierra entregó.",
    body:
      "El fuego, las herramientas y el gesto preciso transforman la materia sin borrar su origen. La pieza nace en ese cruce entre técnica, intuición y cuidado.",
    image: "/images/artisan-bench.png",
    alt: "Banco de joyería con herramientas y oro trabajado",
    anchor: "oficio"
  },
  {
    number: "04",
    kicker: "Significado",
    title: "Una joya vale también por lo que atraviesa.",
    body:
      "El brillo final no oculta el camino: lo resume. En MOONREAL, cada pieza conserva una historia de materia, oficio y vínculo.",
    image: "/images/finished-jewel.png",
    alt: "Joya artesanal de oro sobre piedra y tela",
    anchor: "significado"
  }
];

const metrics = [
  {
    value: "4",
    label: "capas del recorrido"
  },
  {
    value: "1",
    label: "documental principal"
  },
  {
    value: "3",
    label: "piezas complementarias"
  }
];

const youtubeDocumentaryUrl = "https://www.youtube.com/embed/ZjGm0I-64uo?si=FldA6x45AYHSB2iN";

const relatedContent = {
  infograms: [
    {
      id: "infograma-1",
      title: "Infograma 1",
      image: "/uploads/inf1.png"
    },
    {
      id: "infograma-2",
      title: "Infograma 2",
      image: "/uploads/inf2.png"
    }
  ],
  reels: [
    {
      id: "reel-1",
      title: "Reel 1",
      type: "tiktok",
      author: "@moonreal31",
      authorUrl: "https://www.tiktok.com/@moonreal31?refer=embed",
      citeUrl: "https://www.tiktok.com/@moonreal31/video/7645861655766764808",
      videoId: "7645861655766764808",
      text: "MoonReal el lugar donde se hacer realidad tus sueños.",
      musicTitle: "sonido original - moonreal",
      musicUrl: "https://www.tiktok.com/music/sonido-original-moonreal-7645861731353545492?refer=embed"
    }
  ]
};

const socialLinks = [
  {
    name: "Facebook",
    url: "https://www.facebook.com/profile.php?id=61590358507730",
    icon: "fa-brands fa-facebook-f"
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/moonreal444?igsh=azY1emhhZmIxeGJx",
    icon: "fa-brands fa-instagram"
  },
  {
    name: "TikTok",
    url: "https://www.tiktok.com/@moonreal31?lang=es-419",
    icon: "fa-brands fa-tiktok"
  }
];

module.exports = {
  site,
  chapters,
  metrics,
  youtubeDocumentaryUrl,
  relatedContent,
  socialLinks
};

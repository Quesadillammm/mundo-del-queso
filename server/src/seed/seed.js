import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import { env } from "../config/env.js";
import { User } from "../models/User.js";
import { Cheese } from "../models/Cheese.js";
import { Board } from "../models/Board.js";
import { Order } from "../models/Order.js";

const cheeses = [
  {
    name: "Manchego Curado D.O.",
    category: "madurado",
    milk: "oveja",
    origin: "La Mancha, España",
    price: 67000,
    weight: "250 g",
    intensity: 4,
    description:
      "Curación de 12 meses en cueva natural. Pasta firme y untuosa con notas de avellana tostada, un final largo y ligeramente picante que deja huella.",
    image: "/images/producto-manchego.jpg",
    stock: 24,
    featured: true,
    pairings: ["Rioja reserva", "Membrillo", "Almendras tostadas"],
  },
  {
    name: "Brie de Meaux",
    category: "semimadurado",
    milk: "vaca",
    origin: "Isla de Francia, Francia",
    price: 56000,
    weight: "200 g",
    intensity: 3,
    description:
      "La elegancia francesa en su forma más cremosa. Corteza florida de tonos marfil y un corazón que se funde con aromas de champiñón, nata y heno.",
    image: "/images/producto-brie.jpg",
    stock: 18,
    featured: true,
    pairings: ["Chardonnay", "Pan de nueces", "Uvas blancas"],
  },
  {
    name: "Roquefort A.O.P.",
    category: "azul",
    milk: "oveja",
    origin: "Aveyron, Francia",
    price: 71000,
    weight: "200 g",
    intensity: 5,
    description:
      "Madurado en las cuevas de Combalou. Vetas azules intensas, textura desmenuzable y un carácter salino y picante que enamora a los amantes de lo auténtico.",
    image: "/images/producto-roquefort.jpg",
    stock: 12,
    featured: true,
    pairings: ["Sauternes", "Higos frescos", "Miel de romero"],
  },
  {
    name: "Burrata di Andria",
    category: "fresco",
    milk: "vaca",
    origin: "Apulia, Italia",
    price: 40000,
    weight: "2 unidades · 250 g",
    intensity: 2,
    description:
      "Una sorpresa cremosa dentro de una fina envoltura de mozzarella. Recién llegada de Apulia, perfecta con tomate, albahaca y un hilo de aceite de oliva.",
    image: "/images/producto-burrata.jpg",
    stock: 30,
    featured: true,
    pairings: ["Tomate raf", "Albahaca", "Aceite de oliva virgen"],
  },
  {
    name: "Gouda Añejo",
    category: "madurado",
    milk: "vaca",
    origin: "Países Bajos",
    price: 61000,
    weight: "250 g",
    intensity: 4,
    description:
      "Dieciocho meses de paciencia para lograr una pasta ámbar con cristales crujientes de tirosina. Dulzor de caramelo y un punto salino inconfundible.",
    image: "/images/producto-gouda.jpg",
    stock: 20,
    featured: false,
    pairings: ["Cerveza ámbar", "Manzana", "Nueces"],
  },
  {
    name: "Parmigiano Reggiano 24 meses",
    category: "madurado",
    milk: "vaca",
    origin: "Emilia-Romaña, Italia",
    price: 74000,
    weight: "250 g",
    intensity: 5,
    description:
      "El rey de los quesos italianos. Veinticuatro meses de curación le otorgan una textura granulosa, notas de caldo, fruta seca y un umami profundo.",
    image: "/images/producto-parmigiano.jpg",
    stock: 16,
    featured: true,
    pairings: ["Amarone", "Pera", "Aceto balsámico"],
  },
  {
    name: "Cabrales",
    category: "azul",
    milk: "mixta",
    origin: "Asturias, España",
    price: 64000,
    weight: "200 g",
    intensity: 5,
    description:
      "Queso de cueva por excelencia. Elaborado con leche cruda de vaca, oveja y cabra, de pasta untuosa y sabor salvaje, láctico y picante.",
    image: "/images/producto-cabrales.jpg",
    stock: 9,
    featured: false,
    pairings: ["Sidra natural", "Uvas negras", "Pan de centeno"],
  },
  {
    name: "Mozzarella di Bufala Campana",
    category: "fresco",
    milk: "bufala",
    origin: "Campania, Italia",
    price: 43000,
    weight: "250 g",
    intensity: 2,
    description:
      "Leche de búfala campana, hilada a mano cada mañana. Elástica, jugosa y con ese aroma láctico que solo la tradición italiana sabe conservar.",
    image: "/images/producto-mozzarella.jpg",
    stock: 26,
    featured: false,
    pairings: ["Tomate", "Albahaca", "Vino blanco"],
  },
  {
    name: "Comté 18 meses",
    category: "madurado",
    milk: "vaca",
    origin: "Jura, Francia",
    price: 68000,
    weight: "250 g",
    intensity: 4,
    description:
      "Montañas del Jura en cada bocado. Frutado, mantecoso y con un final de avellana que se intensifica con dieciocho meses de afinado en bodega.",
    image: "/images/producto-comte.jpg",
    stock: 14,
    featured: false,
    pairings: ["Vin jaune", "Manzana", "Avellanas"],
  },
  {
    name: "Queso de Cabra Curado",
    category: "madurado",
    milk: "cabra",
    origin: "Andalucía, España",
    price: 58000,
    weight: "200 g",
    intensity: 4,
    description:
      "Corteza rugosa y pasta firme de leche de cabra de sierra. Aromas a romero, cuero y mantequilla, con un picor elegante al final.",
    image: "/images/producto-cabra.jpg",
    stock: 11,
    featured: false,
    pairings: ["Jerez seco", "Membrillo", "Romero"],
  },
  {
    name: "Idiazábal Ahumado",
    category: "semimadurado",
    milk: "oveja",
    origin: "País Vasco, España",
    price: 62000,
    weight: "250 g",
    intensity: 3,
    description:
      "Leche de Latxa y ahumado natural en chimenea de madera. Pasta densa, notas de hoguera y un regusto largo, graso y ligeramente dulce.",
    image: "/images/producto-idiazabal.jpg",
    stock: 8,
    featured: false,
    pairings: ["Txakoli", "Pimiento asado", "Nueces"],
  },
  {
    name: "Camembert de Normandía",
    category: "semimadurado",
    milk: "vaca",
    origin: "Normandía, Francia",
    price: 50000,
    weight: "250 g",
    intensity: 3,
    description:
      "El clásico de corteza blanca y corazón cremoso. Aromas de setas, mantequilla y tierra húmeda. Delicioso templado, casi fundido.",
    image: "/images/producto-camembert.jpg",
    stock: 22,
    featured: false,
    pairings: ["Cidre", "Pera", "Pan rústico"],
  },
];

const PORTION_FACTOR = { pequena: 1, media: 1.5, grande: 2.2 };

async function seed() {
  await connectDB();
  console.log("Sembrando catálogo de quesos...");

  for (const data of cheeses) {
    await Cheese.findOneAndUpdate({ name: data.name }, data, {
      upsert: true,
      returnDocument: "after",
      runValidators: true,
      setDefaultsOnInsert: true,
    });
  }

  const adminEmail = env.adminEmail.toLowerCase();
  let admin = await User.findOne({ email: adminEmail });
  if (!admin) {
    admin = await User.create({
      name: "Elena Quesera",
      email: adminEmail,
      passwordHash: await User.hashPassword(env.adminPassword),
      role: "admin",
      city: "Bogotá",
      phone: "+57 601 555 0123",
    });
    console.log(`Administrador creado: ${adminEmail} / ${env.adminPassword}`);
  } else if (admin.role !== "admin") {
    admin.role = "admin";
    await admin.save();
  }

  const demoEmail = "demo@mundodelqueso.com";
  let demo = await User.findOne({ email: demoEmail });
  if (!demo) {
    demo = await User.create({
      name: "Carlos Amigo",
      email: demoEmail,
      passwordHash: await User.hashPassword("Usuario123!"),
      role: "user",
      city: "Bogotá",
      phone: "+57 310 555 4444",
    });
    console.log(`Usuario demo creado: ${demoEmail} / Usuario123!`);
  }

  const existingOrders = await Order.countDocuments({ user: demo._id });
  if (existingOrders === 0) {
    const all = await Cheese.find();
    const byName = (name) => all.find((cheese) => cheese.name.startsWith(name));

    const manchego = byName("Manchego");
    const brie = byName("Brie");
    const burrata = byName("Burrata");
    const comte = byName("Comté");
    const gouda = byName("Gouda");
    const roquefort = byName("Roquefort");

    const sampleBoards = await Board.create({
      user: demo._id,
      name: "Tabla de domingo",
      occasion: "Cena con amigos",
      notes: "Con mermelada de higo y pan de masa madre.",
      items: [
        { cheese: manchego._id, portion: "media" },
        { cheese: brie._id, portion: "media" },
        { cheese: roquefort._id, portion: "pequena" },
      ],
      totalPrice: Math.round(
        manchego.price * PORTION_FACTOR.media +
          brie.price * PORTION_FACTOR.media +
          roquefort.price * PORTION_FACTOR.pequena
      ),
    });

    const orderOne = await Order.create({
      user: demo._id,
      reference: "MQ-8F3K2A",
      items: [
        {
          kind: "queso",
          ref: manchego._id,
          name: manchego.name,
          image: manchego.image,
          unitPrice: manchego.price,
          qty: 1,
        },
        {
          kind: "queso",
          ref: brie._id,
          name: brie.name,
          image: brie.image,
          unitPrice: brie.price,
          qty: 2,
        },
      ],
      subtotal: manchego.price + brie.price * 2,
      shipping: 22000,
      total: manchego.price + brie.price * 2 + 22000,
      status: "entregado",
      shippingAddress: {
        street: "Calle 85 #12-34, Chapinero",
        city: "Bogotá",
        phone: "+57 310 555 4444",
      },
    });

    const orderTwo = await Order.create({
      user: demo._id,
      reference: "MQ-9L7P4B",
      items: [
        {
          kind: "queso",
          ref: burrata._id,
          name: burrata.name,
          image: burrata.image,
          unitPrice: burrata.price,
          qty: 2,
        },
        {
          kind: "tabla",
          ref: sampleBoards._id,
          name: `Tabla "${sampleBoards.name}"`,
          image: "/images/tabla.jpg",
          unitPrice: sampleBoards.totalPrice,
          qty: 1,
        },
      ],
      subtotal: burrata.price * 2 + sampleBoards.totalPrice,
      shipping: 0,
      total: burrata.price * 2 + sampleBoards.totalPrice,
      status: "enviado",
      shippingAddress: {
        street: "Calle 85 #12-34, Chapinero",
        city: "Bogotá",
        phone: "+57 310 555 4444",
      },
    });

    const orderThree = await Order.create({
      user: demo._id,
      reference: "MQ-3T6R1C",
      items: [
        {
          kind: "queso",
          ref: comte._id,
          name: comte.name,
          image: comte.image,
          unitPrice: comte.price,
          qty: 1,
        },
        {
          kind: "queso",
          ref: gouda._id,
          name: gouda.name,
          image: gouda.image,
          unitPrice: gouda.price,
          qty: 1,
        },
      ],
      subtotal: comte.price + gouda.price,
      shipping: 22000,
      total: comte.price + gouda.price + 22000,
      status: "pendiente",
      shippingAddress: {
        street: "Calle 85 #12-34, Chapinero",
        city: "Bogotá",
        phone: "+57 310 555 4444",
      },
    });

    const daysAgo = (days) => new Date(Date.now() - days * 86400000);
    await Order.updateOne({ _id: orderOne._id }, { createdAt: daysAgo(11) });
    await Order.updateOne({ _id: orderTwo._id }, { createdAt: daysAgo(3) });
    await Order.updateOne({ _id: orderThree._id }, { createdAt: daysAgo(1) });
    console.log("Pedidos y tabla de ejemplo creados para el usuario demo.");
  }

  const total = await Cheese.countDocuments();
  console.log(`Catálogo listo: ${total} quesos.`);
  console.log("Seed completado.");
  await mongoose.disconnect();
}

seed().catch(async (error) => {
  console.error("Error durante el seed:", error);
  await mongoose.disconnect();
  process.exit(1);
});

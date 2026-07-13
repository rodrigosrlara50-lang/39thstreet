export const categories = [
  { id: 'destaques', name: 'Destaques' },
  { id: 'fritas', name: 'Fritas' },
  { id: 'entradas', name: 'Entradas' },
  { id: 'burgers', name: 'Burgers' },
  { id: 'smash', name: 'Burger Smash' },
  { id: 'lanches', name: 'Lanches' },
  { id: 'doces', name: 'Doces' },
  { id: 'milkshakes', name: 'Milkshakes' },
  { id: 'cocktails', name: 'Cocktails - Bar' },
  { id: 'cervejas', name: 'Cervejas' },
  { id: 'trilha', name: 'Cerveja Trilha' },
  { id: 'softdrinks', name: 'Softdrinks' },
  { id: 'bebidas', name: 'Bebidas' },
  { id: 'adicionais', name: 'Adicionais' },
];

export const menuItems = [
  // Fritas
  {
    id: 'f1',
    categoryId: 'fritas',
    name: 'Alho e alecrim',
    description: 'Batatas fritas selecionadas, cortadas e preparadas desde o início na casa, nunca congelada! Acompanham maionese temperada',
    price: 31.90,
    image: '/images/placeholder_fries_1783964172447.png'
  },
  {
    id: 'f2',
    categoryId: 'fritas',
    name: 'Trufada com parmesão ralado',
    description: '',
    price: 37.90,
    image: '/images/placeholder_fries_1783964172447.png'
  },
  {
    id: 'f3',
    categoryId: 'fritas',
    name: 'Creme de queijo, farofa de bacon e cebolinha',
    description: '',
    price: 37.90,
    image: '/images/placeholder_fries_1783964172447.png'
  },
  {
    id: 'f4',
    categoryId: 'fritas',
    name: 'Fritas com catupiry e bacon',
    description: 'Fritas da casa com cobertura de catupiry e bacon',
    price: 37.90,
    image: '/images/placeholder_fries_1783964172447.png'
  },
  
  // Entradas
  {
    id: 'e1',
    categoryId: 'entradas',
    name: 'Coxinha de frango com catupiry (6 uni)',
    description: 'Padaria real',
    price: 37.90,
    image: '/images/placeholder_fries_1783964172447.png'
  },
  {
    id: 'e2',
    categoryId: 'entradas',
    name: 'Pastrami Rolls',
    description: 'Bolinho de pastrami e cream cheese.',
    price: 38.90,
    image: '/images/placeholder_fries_1783964172447.png'
  },

  // Burgers
  {
    id: 'b1',
    categoryId: 'burgers',
    name: 'JFK',
    description: 'Burger 160 gramas, queijo cheddar e maionese.',
    price: 39.90,
    image: '/images/placeholder_burger_1783964159845.png'
  },
  {
    id: 'b2',
    categoryId: 'burgers',
    name: 'Salad',
    description: 'Burger 160 gramas, queijo prato, tomate, alface, cebola roxa, picles e maionese temperada.',
    price: 42.90,
    image: '/images/placeholder_burger_1783964159845.png'
  },
  {
    id: 'b3',
    categoryId: 'burgers',
    name: 'Madison',
    description: 'Burger 160 gramas, queijo cheddar, cebola caramelizada, bacon e maionese. Pão Australiano',
    price: 44.90,
    highlight: 'o lanche que você precisa ter!',
    isPopular: true,
    image: '/images/placeholder_burger_1783964159845.png'
  },
  {
    id: 'b4',
    categoryId: 'burgers',
    name: 'Manhattan',
    description: 'Burger 160 gramas, queijo prato, cogumelo Portobello refogado, maionese de trufa e cebola crispy.',
    price: 46.90,
    image: '/images/placeholder_burger_1783964159845.png'
  },
  {
    id: 'b5',
    categoryId: 'burgers',
    name: 'Porteño',
    description: 'Burger 160 gramas, queijo provolone, chimichurri fresco feito na casa, bacon e maionese.',
    price: 42.90,
    image: '/images/placeholder_burger_1783964159845.png'
  },
  {
    id: 'b6',
    categoryId: 'burgers',
    name: 'Austin',
    description: 'Burger 160 gramas, queijo gorgonzola, barbecue feito na casa e cebola crispy.',
    price: 42.90,
    image: '/images/placeholder_burger_1783964159845.png'
  },
  {
    id: 'b7',
    categoryId: 'burgers',
    name: 'Rockefeller Cheese',
    description: 'Burger 160 gramas, queijo prato, geleia de frutas vermelhas, bacon, rúcula e queijo Lua 100g (pé do morro) empanado e frito.',
    price: 49.90,
    image: '/images/placeholder_burger_1783964159845.png'
  },
  {
    id: 'b8',
    categoryId: 'burgers',
    name: 'Empire Big',
    description: '2 burgers de 160 gramas, queijo cheddar, molho especial e bacon.',
    price: 51.90,
    image: '/images/placeholder_burger_1783964159845.png'
  },
  {
    id: 'b9',
    categoryId: 'burgers',
    name: 'Captain',
    description: 'Burguer de 160g, pão brioche, queijo gorgonzola, cebola roxa, rúcula e geleia de pimenta.',
    price: 42.90,
    image: '/images/placeholder_burger_1783964159845.png'
  },
  {
    id: 'b10',
    categoryId: 'burgers',
    name: 'Cowboy rib',
    description: 'Burger 120 gramas, queijo prato, costela bovina desfiada, catupiry, alho crispy e maionese temperada',
    price: 48.90,
    highlight: 'o lanche que você precisa ter!',
    isPopular: true,
    image: '/images/placeholder_burger_1783964159845.png'
  },
  {
    id: 'b11',
    categoryId: 'burgers',
    name: 'Austins 2.0',
    description: 'Burger 160 gramas, bluecheese, molho barbecue feito na casa, geleia de bacon com mapple e maionese',
    price: 44.90,
    image: '/images/placeholder_burger_1783964159845.png'
  },

  // Burger Smash
  {
    id: 's1',
    categoryId: 'smash',
    name: 'Classic',
    description: 'Smash duplo 80 gramas cada, queijo americano, cebola picada, picles e ketchup.',
    price: 41.90,
    image: '/images/placeholder_burger_1783964159845.png'
  },
  {
    id: 's2',
    categoryId: 'smash',
    name: 'Queens',
    description: 'Smash duplo 80 gramas cada, queijo americano, alface, tomate e molho especial.',
    price: 41.90,
    image: '/images/placeholder_burger_1783964159845.png'
  },
  {
    id: 's3',
    categoryId: 'smash',
    name: 'Brooklyn',
    description: 'Smash duplo 80 gramas cada, queijo americano, bacon, cebola roxa, picles e molho especial.',
    price: 43.90,
    image: '/images/placeholder_burger_1783964159845.png'
  },
  {
    id: 's4',
    categoryId: 'smash',
    name: 'Kids',
    description: 'Smash burger 80 gramas, queijo americano e maionese.',
    price: 31.90,
    image: '/images/placeholder_burger_1783964159845.png'
  },
  {
    id: 's5',
    categoryId: 'smash',
    name: 'Jalapeño',
    description: 'Smash duplo 80 gramas cada, queijo americano, sour cream, farofa de bacon, pimenta jalapeno',
    price: 43.90,
    image: '/images/placeholder_burger_1783964159845.png'
  },

  // Lanches
  {
    id: 'l1',
    categoryId: 'lanches',
    name: 'Chicken',
    description: 'Frango empanado, queijo americano, alface, picles e maionese temperada.',
    price: 38.90,
    image: '/images/placeholder_burger_1783964159845.png'
  },
  {
    id: 'l2',
    categoryId: 'lanches',
    name: 'Box kids',
    description: 'Acompanha: 1 suco 1 fini 1 brinquedo 1 smash burger kids 1 fritas individual',
    price: 43.90,
    image: '/images/placeholder_burger_1783964159845.png'
  },
  {
    id: 'l3',
    categoryId: 'lanches',
    name: 'Chicken supreme',
    description: 'Frango empanado, bacon, tomate, alface, catupiry e maionese',
    price: 42.90,
    image: '/images/placeholder_burger_1783964159845.png'
  },

  // Doces
  { id: 'd1', categoryId: 'doces', name: 'Mathilda Cake', description: 'Bolo de chocolate de 2 camadas, com cobertura de chocolate ao leite', price: 41.90, image: '/images/placeholder_fries_1783964172447.png' },
  { id: 'd2', categoryId: 'doces', name: 'Pudim das galáxias', description: 'Pudim de leite com calda de caramelo servido no copo americano', price: 19.90, image: '/images/placeholder_fries_1783964172447.png' },
  { id: 'd3', categoryId: 'doces', name: 'Cookie Nutella', description: 'Cookie assado na travessa recheado com Nutella servido quente com uma bola de sorvete', price: 39.90, image: '/images/placeholder_fries_1783964172447.png' },
  { id: 'd4', categoryId: 'doces', name: 'Pudim de café das galáxias', description: 'Pudim de Café com calda de caramelo servido no copo americano', price: 19.90, image: '/images/placeholder_fries_1783964172447.png' },

  // Milkshakes
  { id: 'm1', categoryId: 'milkshakes', name: 'Pistache', description: '', price: 28.90, image: '/images/placeholder_fries_1783964172447.png' },
  { id: 'm2', categoryId: 'milkshakes', name: 'Nutella com ninho', description: '', price: 28.90, image: '/images/placeholder_fries_1783964172447.png' },

  // Cocktails
  { id: 'c1', categoryId: 'cocktails', name: 'Negroni', description: 'Gin, vermute e campari.', price: 35.00, image: '/images/placeholder_cocktail_1783964186626.png', isCocktail: true },
  { id: 'c2', categoryId: 'cocktails', name: 'Caju, amigo!', description: 'Vodka, suco de caju, xarope de açúcar e limão.', price: 35.00, image: '/images/placeholder_cocktail_1783964186626.png', isCocktail: true },
  { id: 'c3', categoryId: 'cocktails', name: 'Popstar Martini', description: 'Vodka de baunilha, purê de maracujá, limão, açúcar e acompanha um shot de espumante.', price: 35.00, image: '/images/placeholder_cocktail_1783964186626.png', isCocktail: true },
  { id: 'c4', categoryId: 'cocktails', name: 'Fitzgerald', description: 'Gin, limão, açúcar e bitter aromático.', price: 35.00, image: '/images/placeholder_cocktail_1783964186626.png', isCocktail: true },
  { id: 'c5', categoryId: 'cocktails', name: 'Cosmopolitan', description: 'Vodka citron, limão, cointreau e xarope de cranberry.', price: 35.00, image: '/images/placeholder_cocktail_1783964186626.png', isCocktail: true },
  { id: 'c6', categoryId: 'cocktails', name: 'Aperol Spritz', description: 'Aperol, espumante e água com gás', price: 35.00, image: '/images/placeholder_cocktail_1783964186626.png', isCocktail: true },
  { id: 'c7', categoryId: 'cocktails', name: 'Moscow Mule', description: 'Vodka, açúcar, limão e espuma de gengibre.', price: 35.00, image: '/images/placeholder_cocktail_1783964186626.png', isCocktail: true },
  { id: 'c8', categoryId: 'cocktails', name: 'Tommy\'s Margarita', description: 'Tequila ouro, limão e xarope de agave.', price: 35.00, image: '/images/placeholder_cocktail_1783964186626.png', isCocktail: true },
  { id: 'c9', categoryId: 'cocktails', name: 'Bloody Mary', description: 'Suco de tomate temperado e vodka.', price: 35.00, image: '/images/placeholder_cocktail_1783964186626.png', isCocktail: true },
  { id: 'c10', categoryId: 'cocktails', name: 'Whisky Sour', description: 'Whisky, limão, açúcar e albumina.', price: 35.00, image: '/images/placeholder_cocktail_1783964186626.png', isCocktail: true },
  { id: 'c11', categoryId: 'cocktails', name: 'Banzeiro', description: 'Cachaça amburana, limão, açúcar, vinho tinto e espuma de gengibre.', price: 35.00, image: '/images/placeholder_cocktail_1783964186626.png', isCocktail: true },
  { id: 'c12', categoryId: 'cocktails', name: 'Old Fashioned', description: 'Bourbon, Angostura e açúcar', price: 35.00, image: '/images/placeholder_cocktail_1783964186626.png', isCocktail: true },
  { id: 'c13', categoryId: 'cocktails', name: 'Boulevardier', description: 'Bourbon, Campari e vermute tinto.', price: 35.00, image: '/images/placeholder_cocktail_1783964186626.png', isCocktail: true },
  { id: 'c14', categoryId: 'cocktails', name: 'Cherry Bomb', description: 'Vermute bianco, vermute tinto, vodka, cereja amarena e maracujá.', price: 35.00, image: '/images/placeholder_cocktail_1783964186626.png', isCocktail: true },
  { id: 'c15', categoryId: 'cocktails', name: 'Mai Tai', description: 'Rum escuro, cointreau, xarope de amêndoas e limão.', price: 35.00, image: '/images/placeholder_cocktail_1783964186626.png', isCocktail: true },
  { id: 'c16', categoryId: 'cocktails', name: 'Paper Plane', description: 'Bourbon com banana, Aperol, Cynar, limão e xarope de tangerina', price: 35.00, image: '/images/placeholder_cocktail_1783964186626.png', isCocktail: true },

  // Softdrinks
  { id: 'sd1', categoryId: 'softdrinks', name: 'Chá mate com maracujá e limão', description: 'Bebidas especiais feitas na casa', price: 13.90, image: '/images/placeholder_cocktail_1783964186626.png' },
  { id: 'sd2', categoryId: 'softdrinks', name: 'Chá mate com limão e pêssego', description: '', price: 12.90, image: '/images/placeholder_cocktail_1783964186626.png' },
  { id: 'sd3', categoryId: 'softdrinks', name: 'Cherry Coke – Coca-Cola com cereja', description: '', price: 14.90, image: '/images/placeholder_cocktail_1783964186626.png' },
  { id: 'sd4', categoryId: 'softdrinks', name: 'Limonada clássica', description: '', price: 12.90, image: '/images/placeholder_cocktail_1783964186626.png' },
  { id: 'sd5', categoryId: 'softdrinks', name: 'Limonada com morango', description: '', price: 13.90, image: '/images/placeholder_cocktail_1783964186626.png' },

  // Cerveja Trilha
  { id: 'ct1', categoryId: 'trilha', name: 'Melonrise', description: 'Juicy Ipa - 7%', price: 23.90, image: '/images/placeholder_cocktail_1783964186626.png' },
  { id: 'ct2', categoryId: 'trilha', name: 'Easy Pils !', description: 'Light pilsner - 3,9%', price: 21.90, image: '/images/placeholder_cocktail_1783964186626.png' },

  // Cervejas
  { id: 'cv1', categoryId: 'cervejas', name: 'Heineken', description: '', price: 13.90, image: '/images/placeholder_cocktail_1783964186626.png' },
  { id: 'cv2', categoryId: 'cervejas', name: 'Stella', description: '', price: 13.90, image: '/images/placeholder_cocktail_1783964186626.png' },
  { id: 'cv3', categoryId: 'cervejas', name: 'Bluemoon', description: '', price: 18.90, image: '/images/placeholder_cocktail_1783964186626.png' },

  // Bebidas
  { id: 'bda1', categoryId: 'bebidas', name: 'Coca-cola', description: '', price: 7.90 },
  { id: 'bda2', categoryId: 'bebidas', name: 'Coca-cola zero', description: '', price: 7.90 },
  { id: 'bda3', categoryId: 'bebidas', name: 'Guarana', description: '', price: 7.90 },
  { id: 'bda4', categoryId: 'bebidas', name: 'Schweppes Tonica', description: '', price: 7.90 },
  { id: 'bda5', categoryId: 'bebidas', name: 'Água com e sem gás', description: '', price: 7.90 },
  { id: 'bda6', categoryId: 'bebidas', name: 'Guarana Zero', description: '', price: 7.90 },

  // Adicionais
  { id: 'ad1', categoryId: 'adicionais', name: 'Maionese da casa', price: 4.00 },
  { id: 'ad2', categoryId: 'adicionais', name: 'Maionese temperada', price: 4.20 },
  { id: 'ad3', categoryId: 'adicionais', name: 'Alface', price: 2.00 },
  { id: 'ad4', categoryId: 'adicionais', name: 'Tomate', price: 1.00 },
  { id: 'ad5', categoryId: 'adicionais', name: 'Rúcula', price: 2.00 },
  { id: 'ad6', categoryId: 'adicionais', name: 'Pícles', price: 4.00 },
  { id: 'ad7', categoryId: 'adicionais', name: 'Jalapeño', price: 4.50 },
  { id: 'ad8', categoryId: 'adicionais', name: 'Bacon', price: 9.00 },
  { id: 'ad9', categoryId: 'adicionais', name: 'Molho especial', price: 5.50 },
  { id: 'ad10', categoryId: 'adicionais', name: 'Burger 160g + queijo', price: 16.90 },
  { id: 'ad11', categoryId: 'adicionais', name: 'Chimichurri', price: 3.50 },
  { id: 'ad12', categoryId: 'adicionais', name: 'Burger smash 80g + queijo', price: 14.00 },
  { id: 'ad13', categoryId: 'adicionais', name: 'Cebola roxa', price: 1.00 },
  { id: 'ad14', categoryId: 'adicionais', name: 'Cebola crispy', price: 4.50 },
  { id: 'ad15', categoryId: 'adicionais', name: 'Cebola caramelizada', price: 4.50 },
  { id: 'ad16', categoryId: 'adicionais', name: 'Queijo - fatia', price: 2.90 },
  { id: 'ad17', categoryId: 'adicionais', name: 'Cogumelo refogado', price: 3.50 },
  { id: 'ad18', categoryId: 'adicionais', name: 'Cogumelo recheado', price: 16.00 },
  { id: 'ad19', categoryId: 'adicionais', name: 'Queijo lua empanado', price: 12.90 },
  { id: 'ad20', categoryId: 'adicionais', name: 'Maionese trufada', price: 10.90 }
];

/** Menú base: lo usan seed-menu.ts (alta) y update-menu.ts (actualización). */
export type Dish = [name: string, price: number, description?: string]

export type Category = {
  name: string
  order: number
  description?: string
  dishes: Dish[]
}

export const categories: Category[] = [
  {
    name: 'Burritos',
    order: 1,
    description:
      'From our classic Regular Burrito to our Super and Jumbo options, made your way with your choice of meat, beans, rice, salsa and more.',
    dishes: [
      ['Regular Burrito', 12.15, 'meat, pinto beans, rice, salsa'],
      ['Super Burrito', 13.9, 'sour cream, cheese, meat, beans, rice, salsa, guacamole'],
      [
        'Jumbo Burrito',
        14.5,
        'lettuce, tomato, sour cream, cheese, salsa, guacamole, meat, beans, rice',
      ],
      ['Regular Beef Burrito', 14.85, 'Beef, pinto beans, rice, salsa'],
      [
        'Super Beef Burrito',
        15.9,
        'Same as regular beef burrito plus guacamole, cheese, and sour cream.',
      ],
      ['Regular Shrimp Burrito', 14.85, 'shrimp, beans, rice, salsa, and bell peppers'],
      [
        'Super Shrimp Burrito',
        15.9,
        'shrimp, beans, rice, salsa, bell peppers, guacamole, sour cream, and Cheese',
      ],
      [
        'Regular Vegetarian Burrito',
        9.6,
        'pinto beans, rice, lettuce, salsa (Same as regular burrito without meat)',
      ],
      [
        'Super Vegetarian Burrito',
        11.35,
        'sour cream, cheese, beans, rice, lettuce, salsa, guacamole (Same as super burrito without meat)',
      ],
      [
        'Wet Burrito',
        1.9,
        'Your choice of burrito topped with melted cheese and red chile sauce. $1.90 added to price of burrito of choice.',
      ],
      ['Baby Burrito', 6.8, 'cheese and refried beans'],
      ['Regular Fish Burrito', 14.85, 'fish, rice, beans, salsa'],
      ['Super Fish Burrito', 15.9, 'Same as regular plus guacamole, sour cream, and cheese'],
      ['Regular Lengua Burrito', 13.99, 'Beef tongue, pinto beans, rice, salsa'],
      ['Super Lengua Burrito', 14.99, 'Same as regular plus guacamole, cheese and sour cream'],
    ],
  },
  {
    name: 'Tacos',
    order: 2,
    description:
      'Choose from favorites like carne asada, al pastor, carnitas, chicken, chorizo, and more.',
    dishes: [
      ['Regular Taco', 3.9, 'meat, cilantro, onions and salsa'],
      ['Shrimp Taco', 5.15, 'shrimp, guacamole, sour cream, lettuce'],
      ['Vegetarian Taco', 5.15, 'beans, rice, cheese, guacamole, sour cream, lettuce, tomato'],
      [
        'Taco Salad',
        14.5,
        'Meat, beans, rice, guacamole, sour cream, cheese, lettuce, salsa and flour shell tortilla',
      ],
      ['Taco de Lengua', 4.75, 'beef tongue with cilantro, onion, and salsa'],
      ['Fish Taco', 5.15, 'Fish, lettuce, cheese, and salsa'],
      ['Quesabirria', 5.2, 'Birria with melted cheese (Available in San Anselmo location only)'],
      ['Steak Taco', 4.35, 'Steak, cilantro, onions and salsa'],
    ],
  },
  {
    name: 'A la Carta',
    order: 3,
    dishes: [
      ['Corn Quesadilla', 3.3, '($5.99 with meat)'],
      ['Flour Quesadilla', 4.15, '($7.17 with meat)'],
      ['Super Flour Quesadilla', 13.45, 'meat, cheese, guacamole, and sour cream'],
      ['Enchilada', 5.15, 'With choice of meat, cheese and red or green salsa'],
      ['Chile Relleno', 6.65, 'stuffed pepper'],
      [
        'Tostada',
        8.75,
        'Choice of meat, beans, cheese, sour cream, guacamole, lettuce, tomatoes, and salsa',
      ],
      [
        'Tacos Dorados',
        16.55,
        'Five crispy tacos with lettuce and tomato sauce with choice of chicken, beef or pork',
      ],
      ['Nachos', 11.35, 'cheese, guacamole, sour cream, salsa and refried beans'],
      ['Super Nachos', 15.5, 'meat, salsa, cheese, sour cream, guacamole, refried beans'],
      ['Shrimp Nachos', 17.55, 'Same as regular nachos plus shrimp and bell peppers'],
      ['Torta Regular', 11.35, 'meat, guacamole, sour cream, lettuce, tomatoes'],
      ['Tamal', 4.19, 'Chicken or pork'],
      ['Menudo', 18.6, '(Weekends only) Beef tripe stew'],
      ['Caldo de Res', 19.6, 'Beef stew'],
      ['Torta Ahogada', 9.99, 'fried pork with refried beans, onions, and salsa on top'],
      [
        'Torta de Milanesa',
        15.5,
        'meat, sour cream, avocado, lettuce, onion, jalapeños, and tomatoes',
      ],
      [
        'Sope (1)',
        6.2,
        'refried beans, guacamole, sour cream, cheese, lettuce, salsa, and choice of meat',
      ],
      [
        'Sopes (3)',
        16.55,
        '3 sopes - refried beans, guacamole, sour cream, cheese, lettuce, salsa, and choice of meat',
      ],
    ],
  },
  {
    name: 'Sea Food',
    order: 4,
    dishes: [
      ['Coctel de Camaron', 18.35, 'Shrimp cocktail'],
      [
        'Camarones Ala Plancha',
        20.15,
        'Grilled shrimp, beans with cheese, rice, bell peppers, guacamole, sour cream, lettuce, tortillas',
      ],
      [
        'Camarones Ala Diabla',
        20.15,
        '*Spicy* Grilled shrimp, bell peppers, beans with cheese, rice, guacamole, sour cream, lettuce, tortillas',
      ],
      [
        'Camarones Rancheros',
        20.15,
        'Shrimp, beans with cheese, rice, jalapeños, onions, tomatoes, guacamole, sour cream, lettuce, tortillas',
      ],
      [
        'Camarones Empanizados',
        20.15,
        'Butterfly shrimp, rice, beans with cheese, guacamole, sour cream, lettuce, tortillas',
      ],
      ['Mojarra Frita', 20.15, 'Fried tilapia, beans with cheese, rice, lettuce, tortillas'],
      ['Tostada de Ceviche', 5.9, 'ceviche, mayonnaise, avocado'],
      ['Caldo de Camaron', 18.55, 'Shrimp stew'],
      ['Caldo 7 Mares', 20.7, 'stew with shrimp, crab, scallops, clams, mussels, fish, vegetables'],
      ['Caldo de Pescado', 18.55, 'Fish stew with vegetables'],
      [
        'Campechana',
        19.65,
        'Octopus and shrimp with tomatoes, cilantro, avocado, onions, and ketchup',
      ],
    ],
  },
  {
    name: 'Specials',
    order: 5,
    dishes: [
      [
        'Combination Plate - 1 item',
        11.95,
        'served with rice, refried beans with cheese, lettuce and tomatoes and your choice of the following items: Enchilada - Tamal - Taco - Chile Relleno',
      ],
      [
        'Combination Plate - 2 items',
        14,
        'Served with rice, refried beans with cheese, lettuce and tomatoes and your choice of the following items: Enchilada - Tamal - Taco - Chile Relleno',
      ],
      [
        'Combination Plate - 3 items',
        17.35,
        'served with rice, refried beans with cheese, lettuce and tomatoes and your choice of the following items: Enchilada - Tamal - Taco - Chile Relleno',
      ],
      [
        'Fajitas',
        19.1,
        'Chicken with rice, beans with cheese, guacamole, sour cream, lettuce, tomato, tortillas',
      ],
      ['Mixed Fajitas', 20.95, 'Chicken and beef'],
      [
        'Carne Asada',
        20.65,
        'Grilled steak with rice, beans with cheese, guacamole, sour cream, lettuce, tomatoes, and tortillas',
      ],
      [
        'Chorizo con Huevo',
        17.55,
        'Mexican sausage and eggs with beans with cheese, rice, guacamole, sour cream, lettuce, and tortillas',
      ],
    ],
  },
  {
    name: 'Extras',
    order: 6,
    description: 'Additional portions',
    dishes: [
      ['Guacamole', 1.5],
      ['Sour Cream', 1.35],
      ['Meat', 5.5],
      ['Beans', 3.5],
      ['Rice', 3.5],
      ['Cheese', 1.35],
      ['Flan', 5.15],
    ],
  },
  {
    name: 'Drinks',
    order: 7,
    dishes: [
      ['Small Aguas Frescas 16 oz', 3.09, 'Horchata, iced hibiscus tea, pineapple or melon'],
      ['Large Aguas Frescas 24 oz.', 4.15, 'Horchata, iced hibiscus tea, pineapple or melon'],
      ['Small Fresh Juice 16 oz.', 4.59, 'Orange, carrot or mixed'],
      ['Large Fresh Juice 24 oz.', 6.2, 'Orange, carrot or mixed'],
      ['Jarritos', 3.65, 'Mexican Soda'],
      ['Canned Soda', 2.85],
      ['Mexican Beer', 5.6],
      ['Domestic Beer', 3.9],
      ['Michelada', 8.6],
      ['Bottled Water', 1.95],
      ['Coffee', 3.1],
    ],
  },
]

export const meats = [
  { name: 'Carne asada', translation: 'Beef Steak' },
  { name: 'Pollo', translation: 'Shredded Chicken' },
  { name: 'Pollo adobado', translation: 'Marinated Chicken' },
  { name: 'Al Pastor', translation: 'Marinated Pork' },
  { name: 'Chile Verde', translation: 'Green Chile Pork' },
  { name: 'Lengua', translation: 'Beef Tongue' },
  { name: 'Chorizo', translation: 'Mexican Sausage' },
  { name: 'Carnitas', translation: 'Fried Pork' },
  { name: 'Buche', translation: 'Pork Stomach' },
  { name: 'Cabeza', sanAnselmoOnly: true },
]

/**
 * Platillos que se eliminan de la base al correr update-menu.ts --apply.
 * Se conservan aquí sus datos por si se vuelven a agregar más adelante.
 */
export const removedDishes: { category: string; dish: Dish }[] = [
  {
    category: 'Specials',
    dish: [
      'Chicken Salad',
      11.45,
      'Chicken, lettuce, tomatoes, sweet corn, cheese, avocado, and carrots',
    ],
  },
]

/** Platillos nuevos que se crean si no existen; `after` es el platillo tras el cual se acomodan. */
export const additions: {
  after: string
  category: string
  description?: string
  name: string
  price: number
}[] = [
  {
    after: 'Fajitas',
    category: 'Specials',
    description:
      'Beef with rice, beans with cheese, guacamole, sour cream, lettuce, tomato, tortillas',
    name: 'Beef Fajitas',
    price: 20.65,
  },
]

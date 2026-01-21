const { createApp } = Vue;

createApp({
    data() {
        return {
            selectedCategory: 'All',
            searchQuery: '',
            showModal: false,
            selectedItem: null,
            menuItems: [
                // ========== PASTA - PastaHolic ==========
                {
                    id: 1,
                    name: 'Spaghetti Meatballs',
                    description: 'Classic spaghetti with meatballs',
                    price: 195,
                    category: 'Pasta',
                    image: 'images/pasta.jpg',
                    sizes: [
                        { name: 'Small Tray', price: 195 },
                        { name: 'Medium Tray', price: 310 },
                        { name: 'Large Tray', price: 620 }
                    ]
                },
                {
                    id: 2,
                    name: 'Creamy Spaghetti',
                    description: 'Creamy white sauce spaghetti',
                    price: 160,
                    category: 'Pasta',
                    image: 'images/pasta.jpg',
                    sizes: [
                        { name: 'Small Tray', price: 160 },
                        { name: 'Medium Tray', price: 265 },
                        { name: 'Large Tray', price: 560 }
                    ]
                },
                {
                    id: 3,
                    name: 'Carbonara',
                    description: 'Creamy bacon carbonara pasta',
                    price: 160,
                    category: 'Pasta',
                    image: 'images/pasta.jpg',
                    sizes: [
                        { name: 'Small Tray', price: 160 },
                        { name: 'Medium Tray', price: 265 },
                        { name: 'Large Tray', price: 560 }
                    ]
                },
                {
                    id: 4,
                    name: 'Chicken Macaroni',
                    description: 'Macaroni with chicken chunks',
                    price: 220,
                    category: 'Pasta',
                    image: 'images/pasta.jpg',
                    sizes: [
                        { name: 'Small Tray', price: 220 },
                        { name: 'Medium Tray', price: 310 },
                        { name: 'Large Tray', price: 560 }
                    ]
                },
                {
                    id: 5,
                    name: 'Spicy Shrimp Pasta',
                    description: 'Spicy pasta with shrimp',
                    price: 220,
                    category: 'Pasta',
                    image: 'images/pasta.jpg',
                    sizes: [
                        { name: 'Small Tray', price: 220 },
                        { name: 'Medium Tray', price: 310 },
                        { name: 'Large Tray', price: 560 }
                    ]
                },
                // ========== PASTA - Pinoy Pasta ==========
                {
                    id: 6,
                    name: 'Palabok',
                    description: 'Filipino rice noodles with savory sauce',
                    price: 210,
                    category: 'Pasta',
                    image: 'images/pasta.jpg',
                    sizes: [
                        { name: 'Small Tray', price: 210 },
                        { name: 'Medium Tray', price: 415 },
                        { name: 'Large Tray', price: 830 }
                    ]
                },
                {
                    id: 7,
                    name: 'Sotanghon Guisado',
                    description: 'Stir-fried glass noodles',
                    price: 210,
                    category: 'Pasta',
                    image: 'images/pasta.jpg',
                    sizes: [
                        { name: 'Small Tray', price: 210 },
                        { name: 'Medium Tray', price: 415 },
                        { name: 'Large Tray', price: 830 }
                    ]
                },
                {
                    id: 8,
                    name: 'Pansit Canton',
                    description: 'Stir-fried egg noodles with vegetables',
                    price: 210,
                    category: 'Pasta',
                    image: 'images/pasta.jpg',
                    sizes: [
                        { name: 'Small Tray', price: 210 },
                        { name: 'Medium Tray', price: 415 },
                        { name: 'Large Tray', price: 830 }
                    ]
                },
                {
                    id: 9,
                    name: 'Pansit Guisado',
                    description: 'Sauteed rice noodles',
                    price: 210,
                    category: 'Pasta',
                    image: 'images/pasta.jpg',
                    sizes: [
                        { name: 'Small Tray', price: 210 },
                        { name: 'Medium Tray', price: 415 },
                        { name: 'Large Tray', price: 830 }
                    ]
                },
                // ========== PASTA - Fried Favorites ==========
                {
                    id: 10,
                    name: 'Fried Dumplings',
                    description: 'Crispy fried dumplings',
                    price: 200,
                    category: 'Pasta',
                    image: 'images/pasta.jpg',
                    sizes: [
                        { name: 'Small Tray (20pcs)', price: 200 },
                        { name: 'Medium Tray (35pcs)', price: 350 },
                        { name: 'Large Tray (50pcs)', price: 500 }
                    ]
                },
                {
                    id: 11,
                    name: 'Chicken Cordon Bleu',
                    description: 'Breaded chicken stuffed with ham and cheese',
                    price: 250,
                    category: 'Pasta',
                    image: 'images/pasta.jpg',
                    sizes: [
                        { name: 'Small Tray (4-5 persons)', price: 250 },
                        { name: 'Medium Tray (6-8 persons)', price: 400 },
                        { name: 'Large Tray (8-10 persons)', price: 650 }
                    ]
                },
                {
                    id: 12,
                    name: 'Shanghai',
                    description: 'Crispy spring rolls',
                    price: 200,
                    category: 'Pasta',
                    image: 'images/pasta.jpg',
                    sizes: [
                        { name: 'Small Tray (20pcs)', price: 200 },
                        { name: 'Medium Tray (35pcs)', price: 350 },
                        { name: 'Large Tray (50pcs)', price: 500 }
                    ]
                },
                {
                    id: 13,
                    name: 'Lumpiang Gulay',
                    description: 'Vegetable spring rolls',
                    price: 140,
                    category: 'Pasta',
                    image: 'images/pasta.jpg',
                    sizes: [
                        { name: 'Small Tray (20pcs)', price: 140 },
                        { name: 'Medium Tray (30pcs)', price: 210 },
                        { name: 'Large Tray (50pcs)', price: 350 }
                    ]
                },

                // ========== PLATTER ==========
                {
                    id: 14,
                    name: 'Chopsuey',
                    description: 'Mixed vegetables in savory sauce',
                    price: 195,
                    category: 'Platter',
                    image: 'images/platter.jpg',
                    sizes: null
                },
                {
                    id: 15,
                    name: 'Pansit Canton Platter',
                    description: 'Stir-fried noodles with vegetables',
                    price: 195,
                    category: 'Platter',
                    image: 'images/platter.jpg',
                    sizes: null
                },
                {
                    id: 16,
                    name: 'Sotanghon Guisado Platter',
                    description: 'Glass noodles stir-fried with vegetables',
                    price: 195,
                    category: 'Platter',
                    image: 'images/platter.jpg',
                    sizes: null
                },
                {
                    id: 17,
                    name: 'Lomi',
                    description: 'Thick egg noodle soup',
                    price: 195,
                    category: 'Platter',
                    image: 'images/platter.jpg',
                    sizes: null
                },
                {
                    id: 18,
                    name: 'Garlic Chicken',
                    description: 'Crispy chicken with garlic sauce',
                    price: 220,
                    category: 'Platter',
                    image: 'images/platter.jpg',
                    sizes: null
                },
                {
                    id: 19,
                    name: 'Chicken Sisig',
                    description: 'Sizzling chopped chicken',
                    price: 220,
                    category: 'Platter',
                    image: 'images/platter.jpg',
                    sizes: null
                },
                {
                    id: 20,
                    name: 'Buffalo Wings',
                    description: 'Spicy buffalo-style chicken wings',
                    price: 220,
                    category: 'Platter',
                    image: 'images/platter.jpg',
                    sizes: null
                },
                {
                    id: 21,
                    name: 'Sweet & Sour Chicken',
                    description: 'Crispy chicken in sweet and sour sauce',
                    price: 220,
                    category: 'Platter',
                    image: 'images/platter.jpg',
                    sizes: null
                },
                {
                    id: 22,
                    name: 'Beef Sisig',
                    description: 'Sizzling chopped beef',
                    price: 250,
                    category: 'Platter',
                    image: 'images/platter.jpg',
                    sizes: null
                },
                {
                    id: 23,
                    name: 'Teriyaki',
                    description: 'Japanese-style teriyaki',
                    price: 250,
                    category: 'Platter',
                    image: 'images/platter.jpg',
                    sizes: null
                },
                {
                    id: 24,
                    name: 'Bulalo',
                    description: 'Beef shank soup with bone marrow',
                    price: 250,
                    category: 'Platter',
                    image: 'images/platter.jpg',
                    sizes: null
                },
                {
                    id: 25,
                    name: 'Garlic Shrimp',
                    description: 'Shrimp sauteed in garlic butter',
                    price: 250,
                    category: 'Platter',
                    image: 'images/platter.jpg',
                    sizes: null
                },
                {
                    id: 26,
                    name: 'Shrimp Sinigang',
                    description: 'Sour soup with shrimp',
                    price: 250,
                    category: 'Platter',
                    image: 'images/platter.jpg',
                    sizes: null
                },
                {
                    id: 27,
                    name: 'Spicy Bagaybay',
                    description: 'Spicy seafood dish',
                    price: 250,
                    category: 'Platter',
                    image: 'images/platter.jpg',
                    sizes: null
                },
                {
                    id: 28,
                    name: 'Tuna Sisig',
                    description: 'Sizzling chopped tuna',
                    price: 259,
                    category: 'Platter',
                    image: 'images/platter.jpg',
                    sizes: null
                },
                {
                    id: 29,
                    name: 'Fish Fillet',
                    description: 'Crispy fried fish fillet',
                    price: 250,
                    category: 'Platter',
                    image: 'images/platter.jpg',
                    sizes: null
                },
                {
                    id: 30,
                    name: 'Calamares',
                    description: 'Crispy fried squid rings',
                    price: 250,
                    category: 'Platter',
                    image: 'images/platter.jpg',
                    sizes: null
                },
                {
                    id: 31,
                    name: 'Pork Sisig',
                    description: 'Sizzling chopped pork',
                    price: 250,
                    category: 'Platter',
                    image: 'images/platter.jpg',
                    sizes: null
                },
                {
                    id: 32,
                    name: 'Lechon Kawali',
                    description: 'Crispy deep-fried pork belly',
                    price: 250,
                    category: 'Platter',
                    image: 'images/platter.jpg',
                    sizes: null
                },
                {
                    id: 33,
                    name: 'Crispy Pata',
                    description: 'Crispy deep-fried pork leg',
                    price: 250,
                    category: 'Platter',
                    image: 'images/platter.jpg',
                    sizes: null
                },

                // ========== SULIT MEALS ==========
                {
                    id: 34,
                    name: 'Big Chicken',
                    description: 'Big chicken meal with rice',
                    price: 99,
                    category: 'Sulit Meals',
                    image: 'images/sulit.jpg',
                    sizes: null
                },
                {
                    id: 35,
                    name: 'Garlic Chicken Sulit',
                    description: 'Garlic chicken with rice',
                    price: 99,
                    category: 'Sulit Meals',
                    image: 'images/sulit.jpg',
                    sizes: null
                },
                {
                    id: 36,
                    name: 'Chicken Sisig Sulit',
                    description: 'Chicken sisig with rice',
                    price: 99,
                    category: 'Sulit Meals',
                    image: 'images/sulit.jpg',
                    sizes: null
                },
                {
                    id: 37,
                    name: 'Buffalo Wings Sulit',
                    description: 'Buffalo wings with rice',
                    price: 99,
                    category: 'Sulit Meals',
                    image: 'images/sulit.jpg',
                    sizes: null
                },
                {
                    id: 38,
                    name: 'Torikatsu',
                    description: 'Japanese breaded pork cutlet with rice',
                    price: 120,
                    category: 'Sulit Meals',
                    image: 'images/sulit.jpg',
                    sizes: null
                },
                {
                    id: 39,
                    name: 'Inasal Pecho',
                    description: 'Grilled chicken breast with rice',
                    price: 139,
                    category: 'Sulit Meals',
                    image: 'images/sulit.jpg',
                    sizes: null
                },
                {
                    id: 40,
                    name: 'Garlic Pepper Beef',
                    description: 'Beef in garlic pepper sauce with rice',
                    price: 120,
                    category: 'Sulit Meals',
                    image: 'images/sulit.jpg',
                    sizes: null
                },
                {
                    id: 41,
                    name: 'Beef Sisig Sulit',
                    description: 'Beef sisig with rice',
                    price: 120,
                    category: 'Sulit Meals',
                    image: 'images/sulit.jpg',
                    sizes: null
                },
                {
                    id: 42,
                    name: 'Teriyaki Sulit',
                    description: 'Teriyaki with rice',
                    price: 120,
                    category: 'Sulit Meals',
                    image: 'images/sulit.jpg',
                    sizes: null
                },
                {
                    id: 43,
                    name: 'Spicy Bagaybay Sulit',
                    description: 'Spicy seafood with rice',
                    price: 120,
                    category: 'Sulit Meals',
                    image: 'images/sulit.jpg',
                    sizes: null
                },
                {
                    id: 44,
                    name: 'Tuna Sisig Sulit',
                    description: 'Tuna sisig with rice',
                    price: 120,
                    category: 'Sulit Meals',
                    image: 'images/sulit.jpg',
                    sizes: null
                },
                {
                    id: 45,
                    name: 'Pork Chop',
                    description: 'Grilled pork chop with rice',
                    price: 120,
                    category: 'Sulit Meals',
                    image: 'images/sulit.jpg',
                    sizes: null
                },
                {
                    id: 46,
                    name: 'Pork Sisig Sulit',
                    description: 'Pork sisig with rice',
                    price: 120,
                    category: 'Sulit Meals',
                    image: 'images/sulit.jpg',
                    sizes: null
                },
                {
                    id: 47,
                    name: 'Lechon Kawali Sulit',
                    description: 'Lechon kawali with rice',
                    price: 120,
                    category: 'Sulit Meals',
                    image: 'images/sulit.jpg',
                    sizes: null
                },

                // ========== REFRESHMENTS ==========
                {
                    id: 48,
                    name: 'Smoothree',
                    description: 'Three fruit combination smoothie',
                    price: 65,
                    category: 'Refreshments',
                    image: 'images/refreshment.jpg',
                    sizes: null
                },
                {
                    id: 49,
                    name: 'Smoothee',
                    description: 'Refreshing fruit smoothie',
                    price: 65,
                    category: 'Refreshments',
                    image: 'images/refreshment.jpg',
                    sizes: null
                },
                {
                    id: 50,
                    name: 'Dalgona Coffee',
                    description: 'Whipped coffee drink',
                    price: 65,
                    category: 'Refreshments',
                    image: 'images/refreshment.jpg',
                    sizes: null
                },
                {
                    id: 51,
                    name: 'Matcha',
                    description: 'Japanese green tea drink',
                    price: 65,
                    category: 'Refreshments',
                    image: 'images/refreshment.jpg',
                    sizes: null
                },
                {
                    id: 52,
                    name: 'Milky Strawberry',
                    description: 'Creamy strawberry milk drink',
                    price: 65,
                    category: 'Refreshments',
                    image: 'images/refreshment.jpg',
                    sizes: null
                },
                {
                    id: 53,
                    name: 'Milky Blueberry',
                    description: 'Creamy blueberry milk drink',
                    price: 65,
                    category: 'Refreshments',
                    image: 'images/refreshment.jpg',
                    sizes: null
                },
                {
                    id: 54,
                    name: 'Lemon Tea',
                    description: 'Refreshing lemon iced tea',
                    price: 10,
                    category: 'Refreshments',
                    image: 'images/refreshment.jpg',
                    sizes: null
                },
                {
                    id: 55,
                    name: '8oz Softdrinks',
                    description: 'Assorted soft drinks',
                    price: 15,
                    category: 'Refreshments',
                    image: 'images/refreshment.jpg',
                    sizes: null
                },
                {
                    id: 56,
                    name: 'Flavored Soda',
                    description: 'Assorted flavored sodas',
                    price: 25,
                    category: 'Refreshments',
                    image: 'images/refreshment.jpg',
                    sizes: null
                },
                {
                    id: 57,
                    name: 'Cucumber Juice',
                    description: 'Fresh cucumber juice',
                    price: 20,
                    category: 'Refreshments',
                    image: 'images/refreshment.jpg',
                    sizes: null
                },
                {
                    id: 58,
                    name: 'Soda Float',
                    description: 'Soda with ice cream',
                    price: 35,
                    category: 'Refreshments',
                    image: 'images/refreshment.jpg',
                    sizes: null
                },
                {
                    id: 59,
                    name: 'Hot Coffee (Instant)',
                    description: 'Hot instant coffee',
                    price: 15,
                    category: 'Refreshments',
                    image: 'images/refreshment.jpg',
                    sizes: null
                },
                {
                    id: 60,
                    name: 'Del Monte Juice',
                    description: 'Del Monte fruit juice',
                    price: 50,
                    category: 'Refreshments',
                    image: 'images/refreshment.jpg',
                    sizes: null
                },
                {
                    id: 61,
                    name: 'Cali',
                    description: 'Cali drink',
                    price: 55,
                    category: 'Refreshments',
                    image: 'images/refreshment.jpg',
                    sizes: null
                },

                // ========== BOTTLED PLEASURES ==========
                {
                    id: 62,
                    name: 'Redhorse Stallion',
                    description: 'Extra strong beer with free kropek',
                    price: 60,
                    category: 'Bottled Pleasures',
                    image: 'images/bottled.jpg',
                    sizes: [
                        { name: 'Solo', price: 60 },
                        { name: 'Bucket', price: 360 }
                    ]
                },
                {
                    id: 63,
                    name: 'SanMig Light',
                    description: 'Light beer with free kropek',
                    price: 65,
                    category: 'Bottled Pleasures',
                    image: 'images/bottled.jpg',
                    sizes: [
                        { name: 'Solo', price: 65 },
                        { name: 'Bucket', price: 390 }
                    ]
                },
                {
                    id: 64,
                    name: 'Flavored Beer',
                    description: 'San Miguel flavored beer with free kropek',
                    price: 60,
                    category: 'Bottled Pleasures',
                    image: 'images/bottled.jpg',
                    sizes: [
                        { name: 'Solo', price: 60 },
                        { name: 'Bucket', price: 360 }
                    ]
                },
                {
                    id: 65,
                    name: 'The Bar',
                    description: 'House special drink',
                    price: 0,
                    category: 'Bottled Pleasures',
                    image: 'images/bottled.jpg',
                    sizes: null
                },
                {
                    id: 66,
                    name: 'El Hombre',
                    description: 'House special drink',
                    price: 0,
                    category: 'Bottled Pleasures',
                    image: 'images/bottled.jpg',
                    sizes: null
                },
                {
                    id: 67,
                    name: 'Carlo Rossi',
                    description: 'House special wine',
                    price: 0,
                    category: 'Bottled Pleasures',
                    image: 'images/bottled.jpg',
                    sizes: null
                },
                {
                    id: 68,
                    name: 'Black Label',
                    description: 'House special whisky',
                    price: 0,
                    category: 'Bottled Pleasures',
                    image: 'images/bottled.jpg',
                    sizes: null
                },
                {
                    id: 69,
                    name: 'Yellow Tail',
                    description: 'House special wine',
                    price: 0,
                    category: 'Bottled Pleasures',
                    image: 'images/bottled.jpg',
                    sizes: null
                },
                {
                    id: 70,
                    name: 'Fundador',
                    description: 'House special brandy',
                    price: 0,
                    category: 'Bottled Pleasures',
                    image: 'images/bottled.jpg',
                    sizes: null
                },

                // ========== TIMU-TIMO (Snacks) ==========
                {
                    id: 71,
                    name: 'Dumplings',
                    description: 'Fried dumplings snack',
                    price: 55,
                    category: 'Timu-timo',
                    image: 'images/timo.jpg',
                    sizes: null
                },
                {
                    id: 72,
                    name: 'Shanghai Snack',
                    description: 'Crispy spring rolls',
                    price: 55,
                    category: 'Timu-timo',
                    image: 'images/timo.jpg',
                    sizes: null
                },
                {
                    id: 73,
                    name: 'Fries',
                    description: 'Crispy french fries',
                    price: 36,
                    category: 'Timu-timo',
                    image: 'images/timo.jpg',
                    sizes: null
                },
                {
                    id: 74,
                    name: 'Shawarma',
                    description: 'Middle eastern wrap',
                    price: 65,
                    category: 'Timu-timo',
                    image: 'images/timo.jpg',
                    sizes: null
                },

                // ========== SWEETS ==========
                {
                    id: 75,
                    name: 'Tiramisu',
                    description: 'Italian coffee-flavored dessert',
                    price: 150,
                    category: 'Sweets',
                    image: 'images/timo.jpg',
                    sizes: null
                },
                {
                    id: 76,
                    name: 'Chocolate Mousse in a Cup',
                    description: 'Rich chocolate mousse',
                    price: 65,
                    category: 'Sweets',
                    image: 'images/timo.jpg',
                    sizes: null
                },
                {
                    id: 77,
                    name: 'Black Forest in a Cup',
                    description: 'Black forest cake in a cup',
                    price: 65,
                    category: 'Sweets',
                    image: 'images/timo.jpg',
                    sizes: null
                },
                {
                    id: 78,
                    name: 'Mango Graham',
                    description: 'Mango graham dessert',
                    price: 65,
                    category: 'Sweets',
                    image: 'images/timo.jpg',
                    sizes: null
                },
                {
                    id: 79,
                    name: 'Avocado Graham',
                    description: 'Avocado graham dessert',
                    price: 65,
                    category: 'Sweets',
                    image: 'images/timo.jpg',
                    sizes: null
                },
                {
                    id: 80,
                    name: 'Ube Halaya',
                    description: 'Purple yam dessert',
                    price: 100,
                    category: 'Sweets',
                    image: 'images/timo.jpg',
                    sizes: null
                },
                {
                    id: 81,
                    name: 'Leche Flan',
                    description: 'Creamy caramel custard',
                    price: 100,
                    category: 'Sweets',
                    image: 'images/timo.jpg',
                    sizes: null
                },
                {
                    id: 82,
                    name: 'Ice Cream',
                    description: 'Assorted ice cream flavors',
                    price: 75,
                    category: 'Sweets',
                    image: 'images/timo.jpg',
                    sizes: null
                },

                // ========== ADD ONS ==========
                {
                    id: 83,
                    name: 'Egg',
                    description: 'Fried egg add-on',
                    price: 15,
                    category: 'Add Ons',
                    image: 'images/timo.jpg',
                    sizes: null
                },
                {
                    id: 84,
                    name: 'Rice',
                    description: 'Plain rice',
                    price: 12,
                    category: 'Add Ons',
                    image: 'images/timo.jpg',
                    sizes: null
                },
                {
                    id: 85,
                    name: 'Rice Platter',
                    description: 'Large rice serving for sharing',
                    price: 100,
                    category: 'Add Ons',
                    image: 'images/timo.jpg',
                    sizes: null
                },

                // ========== PARTY OFFERS ==========
                {
                    id: 86,
                    name: 'Big Box',
                    description: 'Bigg Chicken, Rice, Spaghetti, 3pcs Shanghai, Coke Swakto',
                    price: 147,
                    category: 'Party Offers',
                    image: 'images/partyoffer.jpg',
                    sizes: null
                },
                {
                    id: 87,
                    name: 'Meal A',
                    description: 'Bigg Chicken w/gravy, Spaghetti, Coke Swakto',
                    price: 110,
                    category: 'Party Offers',
                    image: 'images/partyoffer.jpg',
                    sizes: null
                },
                {
                    id: 88,
                    name: 'Meal B',
                    description: '1 pc Chicken w/gravy, Spaghetti, 1 Rice, Coke Swakto',
                    price: 82,
                    category: 'Party Offers',
                    image: 'images/partyoffer.jpg',
                    sizes: null
                },
                {
                    id: 89,
                    name: 'Meal C',
                    description: '2 pcs Chicken w/gravy, Spaghetti, 1 Rice, Coke Swakto',
                    price: 107,
                    category: 'Party Offers',
                    image: 'images/partyoffer.jpg',
                    sizes: null
                },

                // ========== PACKAGE DEALS ==========
                {
                    id: 90,
                    name: 'Small Trays Package',
                    description: '3 Viands (Meat) + 1 Gulay/Noodles + 1 Fried Favorite + FREE Small Tray of Sliced Fruits',
                    price: 1700,
                    category: 'Package',
                    image: 'images/package.jpg',
                    sizes: null
                }
            ]
        };
    },
    computed: {
        categories() {
            const cats = ['All', ...new Set(this.menuItems.map(item => item.category))];
            return cats;
        },
        filteredMenu() {
            let items = this.menuItems;

            // Filter by category
            if (this.selectedCategory !== 'All') {
                items = items.filter(item => item.category === this.selectedCategory);
            }

            // Filter by search query
            if (this.searchQuery.trim()) {
                const query = this.searchQuery.toLowerCase().trim();
                items = items.filter(item =>
                    item.name.toLowerCase().includes(query) ||
                    item.description.toLowerCase().includes(query) ||
                    item.category.toLowerCase().includes(query)
                );
            }

            return items;
        }
    },
    methods: {
        formatPrice(price) {
            return price.toFixed(2);
        },
        openModal(item) {
            this.selectedItem = item;
            this.showModal = true;
        },
        closeModal() {
            this.showModal = false;
            this.selectedItem = null;
        }
    }
}).mount('#app');

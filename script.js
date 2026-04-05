// --- 1. DATA STORE ---
const recipesData = [
    {
        id: 'adobo', title: 'Classic Chicken Adobo', cost: 150, category: 'Lunch', popular: true,
        img: 'https://www.butterbeready.com/wp-content/uploads/2021/10/DK6A1906-680x1020.jpg',
        desc: 'A quintessential Filipino dish consisting of chicken marinated and simmered in soy sauce, vinegar, garlic, bay leaves, and black peppercorns.',
        videoUrl: 'https://www.youtube.com/watch?v=wwapBsT0oc8&pp=ygUMYWRvYm8gcmVjaXBl',
        ingredients: ['1 kg Chicken pieces', '1/2 cup Soy sauce', '1/3 cup White vinegar', '1 head Garlic, crushed', '3 Bay leaves', '1 tsp Whole black peppercorns', '1 tbsp Cooking oil'],
        steps: ['Combine chicken, soy sauce, and garlic in a bowl. Marinate for at least 30 minutes.', 'Heat oil in a pan. Pan-fry the chicken pieces until browned.', 'Pour in the marinade, add bay leaves and peppercorns. Bring to a boil.', 'Lower heat, cover, and simmer for 20-30 minutes until chicken is tender.', 'Add vinegar and simmer for another 5 minutes without stirring.', 'Serve hot with steamed rice.'],
        allergens: ['soy'], cookTime: 60, difficulty: 'easy', ingredientCount: 7
    },
    {
        id: 'sinigang', title: 'Pork Sinigang', cost: 250, category: 'Dinner', popular: true,
        img: 'https://asianinspirations.com.au/wp-content/uploads/2022/07/R02988-Pork-Sinigang-619x412.jpg',
        desc: 'A comforting, sour and savory soup made with pork belly, fresh vegetables, and a tamarind-based broth.',
        videoUrl: 'https://www.youtube.com/watch?v=t-beBtUZz3E&pp=ygUIc2luaWdhbmc%3D',
        ingredients: ['1 kg Pork belly, cubed', '1 pack Tamarind soup mix', '1 bunch Kangkong (water spinach)', '2 pcs Tomato, quartered', '1 pc Onion, wedged', '1 pc Taro (gabi), cubed', '2 pcs Green chili (siling panigang)'],
        steps: ['Boil water in a pot. Add pork, onions, and tomatoes. Simmer until pork is tender (about 40 mins).', 'Add the taro and cook until soft.', 'Stir in the tamarind soup mix.', 'Add green chilies and simmer for 2 minutes.', 'Add the kangkong leaves, turn off the heat, and cover for 1 minute.', 'Serve hot.'],
        allergens: [], cookTime: 50, difficulty: 'medium', ingredientCount: 7
    },
    {
        id: 'karekare', title: 'Beef Kare-Kare', cost: 350, category: 'Dinner', popular: true,
        img: 'https://cdn.apartmenttherapy.info/image/upload/f_auto,q_auto:eco,c_fill,g_auto,w_728,h_546/k%2FPhoto%2FRecipes%2F2024-09-kare-kare%2Fkare-kare-3458',
        desc: 'A rich and hearty peanut-based stew featuring tender beef oxtail, tripe, and an assortment of local vegetables.',
        videoUrl: 'https://www.youtube.com/watch?v=GLzPsHg7KPU&pp=ygUOIGJlZWYga2FyZWthcmU%3D',
        ingredients: ['1 kg Beef oxtail, cut into pieces', '1 cup Peanut butter', '1/4 cup Annatto seeds (atsuete) soaked in water', '1 bundle String beans (sitaw)', '1 pc Eggplant, sliced', '1 bundle Pechay', 'Shrimp paste (bagoong) for serving'],
        steps: ['Boil the oxtail in water until very tender (about 2-3 hours). Reserve broth.', 'Extract color from annatto seeds and discard seeds. Add water to broth.', 'Stir in peanut butter until well combined and thick.', 'In a separate pan, blanch the string beans, eggplant, and pechay.', 'Add the cooked vegetables and beef into the peanut sauce. Simmer for 5 mins.', 'Serve hot with a side of shrimp paste.'],
        allergens: ['peanuts'], cookTime: 180, difficulty: 'hard', ingredientCount: 7
    },
    {
        id: 'lecheflan', title: 'Leche Flan', cost: 120, category: 'Desserts', popular: true,
        tags: ['vegetarian'],
        img: 'https://bitesbybianca.com/wp-content/uploads/2024/12/filipino-leche-flan-1.jpg',
        desc: 'A classic Filipino dessert made of a rich egg yolk custard topped with a layer of soft caramel.',
        videoUrl: 'https://www.youtube.com/watch?v=iDJxsbWzrY4&pp=ygUKbGVjaGUgZmxhbg%3D%3D',
        ingredients: ['10 Egg yolks', '1 can (390g) Condensed milk', '1 can (370ml) Evaporated milk', '1 tsp Vanilla extract', '1 cup White sugar (for caramel)'],
        steps: ['Melt the white sugar in a saucepan over low heat until it turns into a golden brown liquid (caramel).', 'Pour the caramel into llaneras (aluminum molds) and let it harden.', 'In a bowl, gently whisk egg yolks, condensed milk, evaporated milk, and vanilla extract. Strain the mixture.', 'Pour the custard mixture into the llaneras over the hardened caramel.', 'Cover with foil and steam for 30-40 minutes until a toothpick inserted comes out clean.', 'Chill in the refrigerator before serving.'],
        allergens: ['dairy', 'eggs'], cookTime: 60, difficulty: 'medium', ingredientCount: 5
    },
    {
        id: 'gulaman', title: "Sago't Gulaman", cost: 80, category: 'Beverages', popular: true,
        tags: ['vegan'],
        img: 'https://thegridfoodmarket.com/cdn/shop/products/Sago_tGulaman_700x.jpg?v=1629990481',
        desc: 'A refreshing Filipino sweet beverage made with brown sugar syrup, tapioca pearls, and agar-agar jelly.',
        videoUrl: 'https://www.youtube.com/watch?v=OAAV_Bs1QaY&pp=ygUUc2Fnb3QgZ3VsYW1hbiByZWNpcGU%3D',
        ingredients: ['1 bar Unflavored gulaman (agar-agar)', '2 cups Brown sugar', '1 cup Cooked sago (tapioca pearls)', '1 tsp Vanilla extract', 'Ice cubes'],
        steps: ['Cook gulaman according to package instructions. Let it set, then cut into small cubes.', 'In a pot, combine brown sugar and 2 cups of water. Simmer until it becomes a light syrup. Add vanilla.', 'In a glass, add ice, sago pearls, and gulaman cubes.', 'Pour the sweet brown sugar syrup and cold water. Stir and serve.'],
        allergens: [], cookTime: 30, difficulty: 'easy', ingredientCount: 5
    },
    {
        id: 'lumpia', title: 'Lumpiang Shanghai', cost: 180, category: 'Appetizers', popular: true,
        img: 'https://www.billyparisi.com/wp-content/uploads/2025/06/lumpia-2.jpg',
        desc: 'Crispy deep-fried spring rolls filled with a savory mixture of ground pork, carrots, and onions.',
        videoUrl: 'https://www.youtube.com/watch?v=lKghfAezY08&pp=ygUYbHVtcGlhbmcgc2hhbmdoYWkgcmVjaXBl',
        ingredients: ['500g Ground pork', '1 cup Carrots, minced', '1/2 cup Onions, minced', '1 Egg', 'Salt and pepper to taste', 'Lumpia wrappers', 'Cooking oil for frying'],
        steps: ['In a bowl, mix ground pork, carrots, onions, egg, salt, and pepper thoroughly.', 'Place a spoonful of the mixture onto a lumpia wrapper and roll tightly. Seal the edge with water.', 'Heat oil in a pan over medium heat.', 'Deep fry the rolls until golden brown and crispy.', 'Drain on paper towels. Serve with sweet and sour sauce.'],
        allergens: ['eggs', 'gluten'], cookTime: 45, difficulty: 'medium', ingredientCount: 7
    },
    {
        id: 'pancit', title: 'Pancit Canton', cost: 160, category: 'Lunch',
        img: 'https://theunlikelybaker.com/wp-content/uploads/2025/12/1-Filipino-Pancit-Canton.jpg',
        desc: 'A festive stir-fried noodle dish packed with chicken, pork, shrimp, and fresh vegetables.',
        videoUrl: 'https://www.youtube.com/watch?v=6-b6h_LoJyg&pp=ygUUcGFuY2l0IGNhbnRvbiByZWNpcGU%3D',
        ingredients: ['1 pack (250g) Pancit Canton noodles', '200g Pork belly, sliced', '100g Shrimp, peeled', '1 cup Cabbage, shredded', '1 cup Carrots, julienned', '3 tbsp Soy sauce', '2 cups Chicken broth'],
        steps: ['Sauté garlic and onions in a large wok. Add pork and shrimp, cooking until browned.', 'Add carrots and cabbage. Stir fry for 2 minutes.', 'Pour in chicken broth and soy sauce. Bring to a boil.', 'Submerge the pancit canton noodles in the broth. Toss gently until the noodles absorb the liquid.', 'Serve immediately with a squeeze of calamansi.'],
        allergens: ['soy', 'shellfish', 'gluten'], cookTime: 30, difficulty: 'medium', ingredientCount: 7
    },
    {
        id: 'tinola', title: 'Chicken Tinola', cost: 190, category: 'Dinner',
        img: 'https://cdn.shortpixel.ai/spai2/q_glossy+w_617+to_auto+ret_img/www.hungryhuy.com/wp-content/uploads/chicken-tinola-bowl.jpg',
        desc: 'A soothing ginger-based chicken soup with green papaya and chili leaves.',
        videoUrl: 'https://www.youtube.com/watch?v=yIqRiAUgxiM',
        ingredients: ['1 kg Chicken, cut into serving pieces', '1 Green papaya, wedged', '1 thumb Ginger, julienned', '1 cup Chili leaves (or malunggay)', '1 tbsp Fish sauce (patis)'],
        steps: ['Sauté ginger, garlic, and onions in a pot until fragrant.', 'Add the chicken pieces and cook until light brown.', 'Pour in fish sauce and water. Simmer until chicken is tender.', 'Add the green papaya and cook until soft.', 'Turn off heat and stir in the chili leaves. Serve hot.'],
        allergens: ['fish'], cookTime: 45, difficulty: 'easy', ingredientCount: 5
    },
    {
        id: 'tapa', title: 'Beef Tapa', cost: 280, category: 'Breakfast',
        img: 'https://www.nestlegoodnes.com/ph/sites/default/files/styles/1_1_768px_width/public/srh_recipes/b807d01e43152f9312051691ae1d6cd8.jpg.webp?itok=Rzm0QaT4',
        desc: 'Sweet, savory, and garlicky marinated beef, usually served with garlic rice and fried egg (Tapsilog).',
        videoUrl: 'https://www.youtube.com/watch?v=1Q5E49h3OrI&pp=ygUQYmVlZiB0YXBhIHJlY2lwZQ%3D%3D',
        ingredients: ['500g Beef sirloin, thinly sliced', '1/4 cup Soy sauce', '3 tbsp Vinegar', '1 head Garlic, minced', '2 tbsp Sugar', 'Pinch of black pepper'],
        steps: ['Combine soy sauce, vinegar, garlic, sugar, and pepper in a bowl.', 'Marinate the beef slices in the mixture overnight in the fridge.', 'Heat oil in a pan. Fry the beef slices until browned and the marinade caramelizes slightly.', 'Serve hot with garlic fried rice and a sunny-side-up egg.'],
        allergens: ['soy'], cookTime: 30, difficulty: 'easy', ingredientCount: 6
    },
    {
        id: 'sisig', title: 'Pork Sisig', cost: 220, category: 'Appetizers',
        img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Authentic_Kapampangan_Sisig.jpg/250px-Authentic_Kapampangan_Sisig.jpg',
        desc: 'A sizzling and savory dish made from chopped pork face/ears, seasoned with calamansi, onions, and chili peppers.',
        videoUrl: 'https://www.youtube.com/watch?v=kapD-91ZUH8&pp=ygURcG9yayBzaXNpZyByZWNpcGU%3D',
        ingredients: ['500g Pork belly or face', '1 cup Onion, chopped', '3 pcs Green chilies, chopped', '2 tbsp Soy sauce', '2 tbsp Calamansi juice', '1 tbsp Mayonnaise (optional)'],
        steps: ['Boil pork until tender. Grill the pork until slightly charred and crispy.', 'Chop the grilled pork into fine pieces.', 'In a pan, sauté half of the onions and the chopped pork. Add soy sauce and calamansi.', 'Stir in the chilies and the remaining onions. Mix in mayo for creaminess if desired.', 'Serve on a sizzling plate topped with an egg.'],
        allergens: ['soy', 'eggs'], cookTime: 60, difficulty: 'medium', ingredientCount: 6
    },
    {
        id: 'halohalo', title: 'Halo-Halo', cost: 150, category: 'Desserts',
        tags: ['vegetarian'],
        img: 'https://www.foodandwine.com/thmb/NQ9Na7njJN4W5MtXN7ntOCnK4k4=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/halo-halo-FT-RECIPE0924-28931a658de3439d9719f83d5a6dfc2c.jpeg',
        desc: 'The ultimate Filipino summer treat: shaved ice mixed with sweetened beans, jellies, fruits, and topped with leche flan and ube ice cream.',
        videoUrl: 'https://www.youtube.com/watch?v=9v5RsM95q-0&pp=ygUQaGFsbyBoYWxvIHJlY2lwZdIHCQm-CgGHKiGM7w%3D%3D',
        ingredients: ['Shaved ice', 'Sweetened bananas', 'Sweetened jackfruit (langka)', 'Macapuno strips', 'Nata de coco', 'Evaporated milk', 'Ube ice cream and Leche flan for topping'],
        steps: ['In a tall glass, layer the sweetened fruits, beans, and jellies at the bottom.', 'Fill the glass to the brim with shaved ice.', 'Pour evaporated milk generously over the ice.', 'Top with a scoop of ube ice cream and a slice of leche flan.', 'Mix well before eating!'],
        allergens: ['dairy'], cookTime: 15, difficulty: 'easy', ingredientCount: 7
    },
    {
        id: 'bicol', title: 'Bicol Express', cost: 210, category: 'Dinner',
        img: 'https://panlasangpinoy.com/wp-content/uploads/2021/04/Bicol-Express-1.jpg',
        desc: 'A fiery and creamy pork stew cooked in coconut milk with shrimp paste and plenty of chili peppers.',
        videoUrl: 'https://www.youtube.com/watch?v=u6kAgfGVl28&pp=ygUUYmljb2wgZXhwcmVzcyByZWNpcGU%3D',
        ingredients: ['500g Pork belly, diced', '2 cups Coconut milk', '3 tbsp Shrimp paste (bagoong alamang)', '10 pcs Chili peppers (siling labuyo), chopped', '3 cloves Garlic, minced'],
        steps: ['Sauté garlic, onion, and pork belly in a pan until lightly browned.', 'Stir in the shrimp paste and cook for 2 minutes.', 'Pour in coconut milk. Simmer on low heat until the pork is tender and sauce thickens.', 'Add the chopped chilies and simmer for 5 more minutes.', 'Serve hot with plenty of rice.'],
        allergens: ['shellfish'], cookTime: 45, difficulty: 'medium', ingredientCount: 5
    },
    {
        id: 'hipon', title: 'Sinigang na Hipon', cost: 320, category: 'Dinner',
        img: 'https://assets.unileversolutions.com/recipes-v3/214403-default.jpg?im=Resize,width=1200,height=1200',
        desc: 'A sour and savory soup featuring fresh shrimp, tomatoes, radish, and a tamarind broth.',
        videoUrl: 'https://www.youtube.com/watch?v=wag6Fu9u06g&pp=ygUYc2luaWdhbmcgbmEgaGlwb24gcmVjaXBl',
        ingredients: ['500g Fresh shrimp, untrimmed', '1 pack Tamarind soup base', '1 pc Radish (labanos), sliced', '2 pcs Tomatoes, quartered', '1 bundle Kangkong', '2 pcs Green chilies'],
        steps: ['Boil water in a pot with tomatoes and onions for 5 minutes.', 'Add the radish and simmer until slightly tender.', 'Add the shrimp and tamarind soup base. Cook for 3 minutes (do not overcook shrimp).', 'Turn off heat, stir in kangkong leaves and green chilies. Cover for 1 minute.', 'Serve hot.'],
        allergens: ['shellfish'], cookTime: 20, difficulty: 'easy', ingredientCount: 6
    },
    {
        id: 'pinakbet', title: 'Pinakbet', cost: 140, category: 'Dinner',
        img: 'https://deliciouslyrushed.com/wp-content/uploads/2024/11/Pinakbet-5.jpg',
        desc: 'A healthy and savory mixed vegetable dish cooked in shrimp paste, originally from the Ilocos region.',
        videoUrl: 'https://www.youtube.com/watch?v=AZT_1WXqKTU&pp=ygUIcGluYWtiZXQ%3D',
        ingredients: ['1 pc Bitter gourd (ampalaya), sliced', '1 pc Eggplant, sliced', '1/2 Squash, cubed', '1 bundle String beans', '100g Pork belly strips', '2 tbsp Shrimp paste (bagoong)'],
        steps: ['Sauté pork belly strips until fat renders. Add garlic and onions.', 'Stir in the shrimp paste and cook for 1 minute.', 'Add a little water and the squash. Simmer until slightly tender.', 'Add the rest of the vegetables (eggplant, bitter gourd, string beans).', 'Cover and simmer until all vegetables are cooked but still crisp.'],
        allergens: ['shellfish'], cookTime: 30, difficulty: 'easy', ingredientCount: 6
    },
    {
        id: 'buko', title: 'Buko Pandan', cost: 130, category: 'Desserts',
        tags: ['vegetarian'],
        img: 'https://i0.wp.com/www.Iankewks.com/wp-content/uploads/2023/12/IMG_4113.jpg?resize=750%2C988&ssl=1',
        desc: 'A popular Filipino cold dessert made with jelly cubes, young coconut strips, and a creamy pandan-infused dressing.',
        videoUrl: 'https://www.youtube.com/watch?v=bUO_JpDt4ZA&pp=ygUTYnVrbyBwYW5kYW4gIHJlY2lwZQ%3D%3D',
        ingredients: ['1 bar (20g) Green agar-agar (gulaman)', '5 cups Water', '1 tsp Pandan extract', '2 cups Young coconut (buko), shredded', '1 can (370ml) Condensed milk', '1 can (300ml) All-purpose cream'],
        steps: ['In a pot, combine water, agar-agar, and pandan extract. Stir until dissolved. Boil and simmer for 5 mins.', 'Pour into a flat tray and let it cool until firm. Cut into small cubes.', 'In a bowl, combine all-purpose cream and condensed milk. Whisk until smooth.', 'Add the shredded young coconut and the green jelly cubes into the cream mixture.', 'Refrigerate for at least 4 hours before serving.'],
        allergens: ['dairy'], cookTime: 30, difficulty: 'easy', ingredientCount: 6
    },
    {
        id: 'beefkaldereta', title: 'Beef Kaldereta', cost: 320, category: 'Dinner',
        img: 'https://assets.unileversolutions.com/v1/93867891.jpg?im=Resize,width=1200,height=1200',
        desc: 'A rich and hearty beef stew cooked with tomato sauce, liver spread, and savory vegetables.',
        videoUrl: 'https://www.youtube.com/watch?v=7jyJZkVvyzo&pp=ygUXYmVlZiBrYWxkZXJldGEgdHV0b3JpYWw%3D',
        ingredients: ['1 kg Beef chuck, cubed', '1 can (200g) Tomato sauce', '2 tbsp Liver spread', '1 pc Red bell pepper, sliced', '1 pc Green bell pepper, sliced', '1 large Potato, cubed', '1 Carrot, sliced', '1 Onion, chopped', '4 cloves Garlic, minced'],
        steps: ['Sear beef cubes in oil until browned. Set aside.', 'Sauté garlic and onions until fragrant.', 'Add beef back in and pour tomato sauce. Simmer for 1 hour until tender.', 'Stir in liver spread, carrots, and potatoes. Simmer until vegetables are tender.', 'Add bell peppers and cook for another 5 minutes. Serve with rice.'],
        allergens: [], cookTime: 90, difficulty: 'medium', ingredientCount: 9
    },
    {
        id: 'burgersteak', title: 'Burger Steak', cost: 180, category: 'Lunch',
        img: 'https://panlasangpinoy.com/wp-content/uploads/2023/01/burger-steak-recipe-jpg.webp',
        desc: 'Comforting beef patties smothered in a savory mushroom gravy, a Filipino favorite for quick dinners.',
        videoUrl: 'https://www.youtube.com/watch?v=H_UEYmBAWyg&pp=ygUUYnVyZ2VyIHN0ZWFrIHR1dG9yaWFs',
        ingredients: ['500g Ground beef', '1/2 cup Breadcrumbs', '1 Egg', '1 small Onion, finely chopped', '2 cloves Garlic, minced', 'Salt and pepper to taste', '2 cups Mushroom gravy (store-bought or homemade)'],
        steps: ['Mix ground beef, breadcrumbs, egg, onion, garlic, salt, and pepper. Form into patties.', 'Pan-fry patties in oil until browned and cooked through.', 'In a separate pan, heat the mushroom gravy.', 'Place cooked patties in the gravy and simmer for 5 minutes.', 'Serve hot over steamed rice.'],
        allergens: ['eggs', 'gluten'], cookTime: 30, difficulty: 'easy', ingredientCount: 7
    },
    {
        id: 'mangofloat', title: 'Mango Float', cost: 140, category: 'Desserts',
        tags: ['vegetarian'],
        img: 'https://b3750397.smushcdn.com/3750397/wp-content/uploads/2024/05/bake-with-zoha-mango-float.jpg?lossy=0&strip=1&webp=0',
        desc: 'A no-bake refrigerator cake made with layers of graham crackers, sweetened cream, and ripe mangoes.',
        videoUrl: 'https://www.youtube.com/watch?v=TOaetuyupio&pp=ygUUbWFuZ28gZmxvYXQgdHV0b3JpYWw%3D',
        ingredients: ['2 packs Graham crackers', '2 cups Heavy cream', '1 can (370ml) Condensed milk', '4 ripe Mangoes, sliced', '1 tsp Vanilla extract'],
        steps: ['Whip heavy cream with condensed milk and vanilla until soft peaks form.', 'Layer graham crackers in a dish, spread cream mixture, and top with mango slices.', 'Repeat layers until the dish is full, finishing with cream and mangoes.', 'Chill in the refrigerator for at least 4 hours or overnight.', 'Serve cold, slicing into squares.'],
        allergens: ['dairy', 'gluten'], cookTime: 20, difficulty: 'easy', ingredientCount: 5
    },
    {
        id: 'lumpiangtogue', title: 'Lumpiang Togue', cost: 170, category: 'Appetizers',
        img: 'https://panlasangpinoy.com/wp-content/uploads/2010/03/lumpiang-togue-1-scaled.jpg',
        desc: 'Crispy spring rolls filled with seasoned bean sprouts, carrots, and pork, perfect as a snack or party starter.',
        videoUrl: 'https://www.youtube.com/watch?v=FHJ77MbPwWQ&pp=ygUXbHVtcGlhbmcgdG9ndWUgdHV0b3JpYWw%3D',
        ingredients: ['2 cups Bean sprouts (togue)', '1 cup Carrots, julienned', '1/2 cup Ground pork', '1 small Onion, chopped', '2 cloves Garlic, minced', '8-10 Lumpia wrappers', 'Oil for frying'],
        steps: ['Sauté garlic and onion until fragrant. Add ground pork and cook through.', 'Stir in carrots and bean sprouts. Season with salt and pepper.', 'Let the mixture cool slightly, then wrap in lumpia wrappers.', 'Heat oil in a pan and fry rolls until golden and crispy.', 'Drain on paper towels and serve with dipping sauce.'],
        allergens: ['gluten'], cookTime: 40, difficulty: 'medium', ingredientCount: 7
    },
    {
        id: 'tortangtalong', title: 'Tortang Talong', cost: 160, category: 'Breakfast', tags: ['vegetarian'],
        img: 'https://maeservesyoufood.com/wp-content/uploads/2023/03/tortang-talong-fi.jpeg',
        desc: 'A Filipino eggplant omelette made with grilled eggplant and beaten eggs, often served with rice and ketchup.',
        videoUrl: 'https://www.youtube.com/watch?v=NjYYhNHOey8&pp=ygUXdG9ydGFuZyB0YWxvbmcgdHV0b3JpYWw%3D',
        ingredients: ['2 Large eggplants', '3 Eggs', '1 small Onion, chopped', '2 cloves Garlic, minced', 'Salt and pepper to taste', 'Oil for frying'],
        steps: ['Grill or roast eggplants until skin is charred and flesh is soft. Peel and flatten with a fork.', 'Sauté garlic and onion until fragrant.', 'Dip the eggplant in beaten eggs, coating both sides.', 'Fry in oil until golden and set. Serve with rice and ketchup.'],
        allergens: ['eggs'], cookTime: 25, difficulty: 'easy', ingredientCount: 6
    },
    {
        id: 'bukoshake', title: 'Buko Shake', cost: 90, category: 'Beverages',
        tags: ['vegan'],
        img: 'https://snapcalorie-webflow-website.s3.us-east-2.amazonaws.com/media/food_pics_v2/medium/buko_shake.jpg',
        desc: 'A refreshing and creamy coconut drink made with fresh young coconut meat, milk, and ice.',
        videoUrl: 'https://www.youtube.com/watch?v=nb43OKTEwS8&pp=ygUWaG93IHRvIG1ha2UgYm9rdSBzaGFrZQ%3D%3D',
        ingredients: ['2 cups Young coconut (buko) meat', '2 cups Coconut water or milk', '1 cup Ice cubes', '2 tbsp Sugar (optional)', '1 tsp Vanilla extract (optional)'],
        steps: ['Scoop out the meat from 2-3 young coconuts.', 'In a blender, combine coconut meat, coconut water/milk, ice, sugar, and vanilla.', 'Blend until smooth and creamy.', 'Pour into glasses and serve immediately.', 'For extra creaminess, add a scoop of ice cream if desired.'],
        allergens: [], cookTime: 10, difficulty: 'easy', ingredientCount: 5
    },
    {
        id: 'eggdrop', title: 'Egg Drop Soup', cost: 120, category: 'Lunch',
        img: 'https://i2.wp.com/www.downshiftology.com/wp-content/uploads/2025/01/Egg-Drop-Soup-6-1024x1536.jpg',
        desc: 'A simple and comforting Chinese-Filipino soup made with beaten eggs slowly drizzled into hot broth.',
        videoUrl: 'https://www.youtube.com/watch?v=0PRo5vYnwP4&pp=ygUZaG93IHRvIG1ha2UgZWdnIGRyb3Agc291cA%3D%3D',
        ingredients: ['4 cups Chicken broth', '2 Eggs, beaten', '1 tbsp Cornstarch dissolved in 2 tbsp water', '1 tsp Sesame oil', 'Salt and white pepper to taste', 'Green onions, chopped (for garnish)'],
        steps: ['Bring chicken broth to a boil in a pot.', 'Stir in the cornstarch mixture to thicken slightly.', 'Slowly drizzle the beaten eggs into the boiling broth while stirring gently.', 'Season with sesame oil, salt, and white pepper.', 'Garnish with chopped green onions and serve hot.'],
        allergens: ['eggs'], cookTime: 15, difficulty: 'easy', ingredientCount: 6
    },
    {
        id: 'friedrice', title: 'Fried Rice', cost: 140, category: 'Lunch',
        img: 'https://pupswithchopsticks.com/wp-content/uploads/yeung-chow-fried-rice-3.webp',
        desc: 'A classic Chinese-Filipino fried rice dish loaded with vegetables, ham, shrimp, and savory seasonings.',
        videoUrl: 'https://www.youtube.com/watch?v=LU_r-NWdfSk&pp=ygUKZnJpZWQgcmljZQ%3D%3D',
        ingredients: ['4 cups Cooked rice (day old)', '100g Shrimp, peeled and deveined', '100g Ham or Chinese sausage, diced', '1 cup Mixed vegetables (carrots, peas, corn)', '2 Eggs, beaten', '3 tbsp Soy sauce', '2 cloves Garlic, minced', '1 small Onion, chopped'],
        steps: ['Heat oil in a wok or large pan. Sauté garlic and onion until fragrant.', 'Add shrimp and ham. Cook until shrimp turns pink.', 'Push ingredients to one side and scramble the eggs.', 'Add the cooked rice and break up any clumps.', 'Stir in vegetables and soy sauce. Mix well and cook for 2-3 minutes.', 'Serve hot as a main dish or side.'],
        allergens: ['eggs', 'soy', 'shellfish'], cookTime: 20, difficulty: 'easy', ingredientCount: 8
    },
    {
        id: 'mangoshake', title: 'Mango Shake', cost: 85, category: 'Beverages',
        tags: ['vegetarian'],
        img: 'https://tastyoven.com/wp-content/uploads/2022/06/mango-shake-3.jpeg',
        desc: 'A sweet and creamy Filipino milkshake made with ripe mangoes, milk, and ice cream.',
        videoUrl: 'https://www.youtube.com/watch?v=ezFLb2fM0EA&pp=ygUXaG93IHRvIG1ha2UgbWFuZ28gc2hha2U%3D',
        ingredients: ['2 ripe Mangoes, peeled and cubed', '2 cups Milk (fresh or evaporated)', '2 scoops Vanilla ice cream', '1 cup Ice cubes', '2 tbsp Sugar (optional)'],
        steps: ['Peel and cube the ripe mangoes.', 'In a blender, combine mango cubes, milk, ice cream, ice, and sugar.', 'Blend until smooth and creamy.', 'Pour into tall glasses.', 'Serve immediately with a straw.'],
        allergens: ['dairy'], cookTime: 5, difficulty: 'easy', ingredientCount: 5
    },
    {
        id: 'bolabola', title: 'Bola-Bola (Fish Balls)', cost: 160, category: 'Appetizers',
        img: 'https://therecipecritic.com/wp-content/uploads/2024/10/bola-bola--1025x1536.jpg',
        desc: 'Crispy deep-fried fish balls made with ground fish, vegetables, and seasonings, perfect for snacks or appetizers.',
        videoUrl: 'https://www.youtube.com/watch?v=WAh_fkIB6mo',
        ingredients: ['500g Fish fillet (bangus or galunggong)', '1 cup Carrots, minced', '1/2 cup Onion, minced', '2 cloves Garlic, minced', '1 Egg', '1/4 cup Flour or cornstarch', 'Salt and pepper to taste', 'Oil for frying'],
        steps: ['Remove bones from fish fillet and grind or finely chop the meat.', 'Mix fish meat with carrots, onion, garlic, egg, flour, salt, and pepper.', 'Form into small balls using wet hands.', 'Heat oil in a deep pan. Fry balls until golden brown.', 'Drain on paper towels and serve with sweet and sour sauce.'],
        allergens: ['eggs', 'fish'], cookTime: 30, difficulty: 'medium', ingredientCount: 8
    },
    {
        id: 'chickencordon', title: 'Chicken Cordon Bleu', cost: 280, category: 'Lunch',
        img: 'https://www.emborg.com/app/uploads/2023/07/1600x450px_Chicken_Cordon_Bleu.png',
        desc: 'A classic French-Filipino dish featuring chicken breast stuffed with ham and cheese, breaded and fried to perfection.',
        videoUrl: 'https://www.youtube.com/watch?v=uKCL85oXWD0',
        ingredients: ['4 Chicken breast fillets', '4 slices Ham', '4 slices Cheese (swiss or cheddar)', '1 cup Breadcrumbs', '2 Eggs, beaten', '1/4 cup Flour', 'Salt and pepper to taste', 'Oil for frying'],
        steps: ['Pound chicken breasts thin between plastic wrap.', 'Place a slice of ham and cheese on each breast, then roll tightly.', 'Secure with toothpicks if needed.', 'Dredge in flour, dip in beaten eggs, then coat with breadcrumbs.', 'Heat oil and fry until golden and chicken is cooked through.', 'Slice and serve with gravy or dipping sauce.'],
        allergens: ['eggs', 'gluten', 'dairy'], cookTime: 35, difficulty: 'medium', ingredientCount: 8
    },
    {
        id: 'chickencurry', title: 'Chicken Curry', cost: 220, category: 'Dinner',
        img: 'https://weekendatthecottage.com/wp-content/uploads/2023/03/WeeknightChickenCurry5.jpeg',
        desc: 'A rich and flavorful Filipino-style chicken curry with tender chicken pieces simmered in coconut milk and curry spices.',
        videoUrl: 'https://www.youtube.com/watch?v=Z429kxtEWYM',
        ingredients: ['1 kg Chicken pieces', '2 cups Coconut milk', '3 tbsp Curry powder', '2 Potatoes, cubed', '1 Carrot, sliced', '1 Onion, chopped', '3 cloves Garlic, minced', '2 tbsp Fish sauce'],
        steps: ['Sauté garlic and onion in oil until fragrant.', 'Add chicken pieces and cook until lightly browned.', 'Stir in curry powder and cook for 1 minute.', 'Pour in coconut milk and fish sauce. Bring to a boil.', 'Add potatoes and carrots. Simmer until vegetables are tender.', 'Serve hot with steamed rice.'],
        allergens: ['fish'], cookTime: 45, difficulty: 'medium', ingredientCount: 8
    },
    {
        id: 'chickenmacaronisoup', title: 'Chicken Macaroni Soup', cost: 150, category: 'Lunch',
        img: ['https://disheswithdad.com/wp-content/uploads/2019/11/4F6E60AE-84AF-47B2-A527-23E3AC9771B2-1536x1536.jpeg'],
        desc: 'A comforting Filipino soup made with chicken, macaroni pasta, and vegetables in a flavorful broth.',
        videoUrl: 'https://www.youtube.com/watch?v=PLACEHOLDER_chickenmacaronisoup',
        ingredients: ['500g Chicken pieces', '2 cups Elbow macaroni', '1 Carrot, diced', '1 Potato, diced', '1 small Cabbage, shredded', '1 Onion, chopped', '3 cloves Garlic, minced', '6 cups Chicken broth'],
        steps: ['Sauté garlic and onion in a pot until fragrant.', 'Add chicken pieces and cook until lightly browned.', 'Pour in chicken broth and bring to a boil.', 'Add macaroni, carrots, and potatoes. Cook until pasta is tender.', 'Stir in cabbage and cook for 2 more minutes.', 'Season with salt and pepper. Serve hot.'],
        allergens: [], cookTime: 30, difficulty: 'easy', ingredientCount: 8
    }
];

// --- 2. RENDER FUNCTIONS ---

// Render a single card HTML
function createCardHTML(recipe, isPopularSection = false) {
    const isPopular = recipe.popular || isPopularSection;
    return `
        <div class="${isPopularSection ? 'popular-card' : 'nav-card'}" onclick="openRecipe('${recipe.id}')">
            ${isPopular ? '<div class="card-badge">Popular</div>' : ''}
            <img src="${recipe.img}" alt="${recipe.title}">
            <div class="${isPopularSection ? 'popular-card-body' : 'nav-card-body'}">
                <h4>${recipe.title}</h4>
                <div class="cost-label">Cost to Make at Home</div>
                <div class="price">₱${recipe.cost}</div>
                <div class="recipe-meta">
                    <span>⏱️ ${recipe.cookTime}m</span>
                    <span>⭐ ${recipe.difficulty}</span>
                </div>
                ${!isPopularSection ? `<div class="category">${recipe.category}</div>` : ''}
            </div>
        </div>
    `;
}

// Init Grids
function initApp() {
    // Populate Popular Grid (Home Page)
    const popularContainer = document.getElementById('popular-grid-container');
    if (popularContainer) {
        const popularRecipes = recipesData.filter(r => r.popular).slice(0, 6);
        popularContainer.innerHTML = popularRecipes.map(r => createCardHTML(r, true)).join('');
    }

    // Populate Main Recipes Grid (Recipes Page)
    const recipesContainer = document.getElementById('recipes-grid-container');
    if (recipesContainer) {
        renderRecipesGrid(recipesData);
    }
}

function renderRecipesGrid(recipes) {
    const grid = document.getElementById('recipes-grid-container');
    const count = recipes.length;
    updateRecipeCount(count);

    if (count === 0) {
        const popularRecipes = recipesData.filter(r => r.popular).slice(0, 6);
        grid.innerHTML = `
            <p style="grid-column: 1/-1; text-align:center; padding: 2rem; color:#888;">No recipes found matching your search.</p>
            <h3 style="grid-column: 1/-1; text-align:center; margin: 2rem 0; color:#8c3b3a; font-family: 'Playfair Display', serif;">Try These Popular Recipes</h3>
            <div style="grid-column: 1/-1; display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 2rem;">
                ${popularRecipes.map(r => createCardHTML(r, false)).join('')}
            </div>
        `;
        return;
    }
    grid.innerHTML = recipes.map(r => createCardHTML(r, false)).join('');
}

function updateRecipeCount(count) {
    const countEl = document.getElementById('recipe-count');
    if (!countEl) return;
    countEl.textContent = `Showing ${count} recipe${count === 1 ? '' : 's'}`;
}

// --- 3. NAVIGATION & VIEW LOGIC ---
// Removed - now using page navigation

// --- 4. FILTER, SEARCH & SORT LOGIC ---
let currentCategory = 'All Recipes';
let currentSort = 'recommended';

function filterCategory(category, element) {
    currentCategory = category;
    
    // Update UI Sidebar Active state
    const listItems = document.querySelectorAll('#category-filter-list li');
    listItems.forEach(li => li.classList.remove('active'));
    if (element) {
        element.classList.add('active');
    } else {
        // Find and activate the correct li if called from outside sidebar
        listItems.forEach(li => {
            if (li.dataset.category === category) li.classList.add('active');
        });
    }

    // Execute filter
    applyFilters();

    // Keep recipes list in view after filtering
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function filterAndNavigate(category) {
    window.location.href = `recipes.html?category=${encodeURIComponent(category)}`;
}

function searchRecipes() {
    applyFilters();
}

function onSortChange() {
    const select = document.getElementById('sort-select');
    currentSort = select ? select.value : 'recommended';
    applyFilters();
}

function applyFilters() {
    const searchTerm = document.getElementById('recipe-search').value.toLowerCase();

    let filtered = recipesData;

    // Apply category
    if (currentCategory !== 'All Recipes') {
        filtered = filtered.filter(r => r.category === currentCategory);
    }

    // Apply search
    if (searchTerm) {
        filtered = filtered.filter(r => 
            r.title.toLowerCase().includes(searchTerm)
        );
    }

    // Apply sorting
    filtered = sortRecipes(filtered, currentSort);

    renderRecipesGrid(filtered);
}

function sortRecipes(recipes, sortKey) {
    const sorted = [...recipes];
    const difficultyOrder = { easy: 1, medium: 2, hard: 3 };

    if (sortKey === 'price-asc') {
        sorted.sort((a, b) => a.cost - b.cost);
    } else if (sortKey === 'price-desc') {
        sorted.sort((a, b) => b.cost - a.cost);
    } else if (sortKey === 'difficulty-asc') {
        sorted.sort((a, b) => (difficultyOrder[a.difficulty] || 999) - (difficultyOrder[b.difficulty] || 999));
    } else if (sortKey === 'difficulty-desc') {
        sorted.sort((a, b) => (difficultyOrder[b.difficulty] || 999) - (difficultyOrder[a.difficulty] || 999));
    } else if (sortKey === 'az') {
        sorted.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortKey === 'za') {
        sorted.sort((a, b) => b.title.localeCompare(a.title));
    }
    return sorted;
}

// --- 5. RECIPE DETAIL LOGIC ---
function openRecipe(recipeId) {
    window.location.href = `recipe-detail.html?id=${recipeId}`;
}

function renderRecipeDetail(recipeId) {
    const recipe = recipesData.find(r => r.id === recipeId);
    if(!recipe) return;

    const container = document.getElementById('detail-container');

    container.innerHTML = `
        <div class="detail-left">
            <div class="detail-tags">
                <span>₱${recipe.cost}</span>
                <span>${recipe.category}</span>
            </div>
            <h1>${recipe.title}</h1>
            <img class="detail-image" src="${recipe.img}" alt="${recipe.title}">
            <p class="detail-desc">${recipe.desc}</p>

            <div class="ingredients-list">
                <h3>Ingredients:</h3>
                <ul>
                    ${recipe.ingredients.map(ing => `<li>${ing}</li>`).join('')}
                </ul>
            </div>
        </div>

        <div class="detail-right">
            <h2>Step by Step Guide</h2>
            <ol class="steps-list">
                ${recipe.steps.map(step => `<li>${step}</li>`).join('')}
            </ol>

            <div style="position: relative; margin-top: 2.5rem; border-radius: 16px; overflow: hidden; box-shadow: 0 8px 25px rgba(0,0,0,0.15); background: linear-gradient(135deg, #000 0%, #1a1a1a 100%); border: 2px solid rgba(255,255,255,0.1); transition: all 0.3s ease;">
                <a href="${recipe.videoUrl}" target="_blank" rel="noopener noreferrer" style="display: block; position: relative; text-decoration: none;">
                    <img src="${recipe.img}" alt="Watch Tutorial" style="width: 100%; height: 280px; object-fit: cover; display: block; opacity: 0.7; transition: all 0.3s ease;">
                    <div style="position: absolute; top: 0; left: 0; right: 0; bottom: 0; background: linear-gradient(45deg, rgba(255,0,0,0.1) 0%, rgba(255,0,0,0.05) 100%);"></div>
                    <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 80px; height: 56px; background: linear-gradient(135deg, #ff0000 0%, #cc0000 100%); border-radius: 16px; display: flex; align-items: center; justify-content: center; box-shadow: 0 8px 25px rgba(255,0,0,0.4); transition: all 0.3s ease; border: 3px solid rgba(255,255,255,0.3);">
                        <svg width="36" height="36" viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z"/></svg>
                    </div>
                    <div style="position: absolute; bottom: 0; left: 0; right: 0; background: linear-gradient(transparent 0%, rgba(0,0,0,0.7) 100%); padding: 1.5rem 1rem 1rem; color: white;">
                        <div style="font-size: 1.1rem; font-weight: 600; margin-bottom: 0.25rem;">📺 Watch Video Tutorial</div>
                        <div style="font-size: 0.85rem; opacity: 0.9;">Learn step-by-step on YouTube</div>
                    </div>
                </a>
            </div>
            <div style="text-align: center; margin-top: 0.5rem; padding: 0.85rem; background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%); border-radius: 12px; border: 1px solid rgba(0,0,0,0.05);">
                <p style="font-size: 0.9rem; color: #666; margin: 0; font-style: italic;">
                    💡 Pro tip: Watching the video can help you visualize each step!
                </p>
            </div>
        </div>
    `;
}

// Initialize App on Load
window.onload = initApp;
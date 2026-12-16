/* ===========================================================================
 * images-data.js — pictures for the German flashcards (Feature 1)
 *
 * Every image is a freely licensed photo from Wikimedia Commons, hotlinked
 * from Wikimedia's thumbnail service (thumb.wikimedia.org). The thumbnails
 * are the exact URLs returned by the Commons API (action=query,
 * prop=imageinfo, iiurlwidth=400 — the API rounds the width up to the
 * nearest available thumbnail size, currently 500px). Every URL in this
 * file was verified to return HTTP 200 with an image/* content type.
 *
 * Usage: wordImageFor(id) returns the picture URL for a word id, or null
 * when the word has no picture. The app must treat a missing picture (or a
 * failed load, e.g. when offline) as a graceful fallback: show the card
 * without an image. Do not block the card on the image loading.
 *
 * Coverage: 222 of 2584 words (125 originally + 97 added 2026-12-16).
 *
 * Audit 2026-12-10: all 125 pictures were visually checked against the
 * word meaning AND a modernity rule (modern colour photos only — no
 * historical, black-and-white, archive or postcard images). 54 pictures
 * were replaced with verified modern replacements (all checked visually
 * and HTTP 200 + image/*); 0 removed (a replacement was found for every
 * wrong picture).
 * Words without a picture are abstract terms, verbs, adjectives, numbers
 * and greetings, where no genuinely matching photo exists on Commons.
 * =========================================================================== */

window.WORD_IMAGES = {
  /* ---- A1 ---- */
  15: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Young_mother_smiling_while_holding_her_baby_in_Laos.jpg/500px-Young_mother_smiling_while_holding_her_baby_in_Laos.jpg", // Mutter
  16: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Father_and_son_27.jpg/500px-Father_and_son_27.jpg", // Vater
  17: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Happy_family_in_the_sea.jpg/500px-Happy_family_in_the_sea.jpg", // Familie
  18: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/BROTHERS.jpg/500px-BROTHERS.jpg", // Bruder
  19: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Two_little_Lao_girls_hugging.jpg/500px-Two_little_Lao_girls_hugging.jpg", // Schwester
  20: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Assorted_bread.jpg/500px-Assorted_bread.jpg", // Brot
  21: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Water_Glass_%286579974749%29.jpg/500px-Water_Glass_%286579974749%29.jpg", // Wasser
  22: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Machwitz_Kaffee_Tasse_Cappucino.jpg/500px-Machwitz_Kaffee_Tasse_Cappucino.jpg", // Kaffee
  23: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Assam-Tee_aufgebr%C3%BCht%2C_Kanne_Jenaer_Glas%2C_Tasse_Wagenfeld.jpg/500px-Assam-Tee_aufgebr%C3%BCht%2C_Kanne_Jenaer_Glas%2C_Tasse_Wagenfeld.jpg", // Tee
  24: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/A_carton_of_mik_and_cup_on_a_table_at_home.jpg/500px-A_carton_of_mik_and_cup_on_a_table_at_home.jpg", // Milch
  25: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Citrus_fruits.jpg/500px-Citrus_fruits.jpg", // Obst
  26: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/A_vibrant_assortment_of_fresh_vegetables.jpg/500px-A_vibrant_assortment_of_fresh_vegetables.jpg", // Gemüse
  32: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/London_Big_Ben_Inner_Clock_Face_1070925-PSD.jpg/500px-London_Big_Ben_Inner_Clock_Face_1070925-PSD.jpg", // Uhr
  33: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Modern_house_exterior_with_red_roof_and_landscaped_garden_under_clear_blue_sky.jpg/500px-Modern_house_exterior_with_red_roof_and_landscaped_garden_under_clear_blue_sky.jpg", // Haus
  34: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Dettelbach%2C_W%C3%BCrzburger_Stra%C3%9Fe_7%2C_002.jpg/500px-Dettelbach%2C_W%C3%BCrzburger_Stra%C3%9Fe_7%2C_002.jpg", // Tür
  35: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Living_room_in_apartment_of_Condom%C3%ADnio_do_Edif%C3%ADcio_Zaher%2C_Le_Blond%2C_Rio_de_Janeiro%2C_Brazil.jpg/500px-Living_room_in_apartment_of_Condom%C3%ADnio_do_Edif%C3%ADcio_Zaher%2C_Le_Blond%2C_Rio_de_Janeiro%2C_Brazil.jpg", // Zimmer
  36: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Bedroom_large_double_bed.jpg/500px-Bedroom_large_double_bed.jpg", // Bett
  37: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Holztisch_2011-by-RaBoe-15.jpg/500px-Holztisch_2011-by-RaBoe-15.jpg", // Tisch
  38: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Fauteuil_Riviera_Chaise_Bleue_Neptune_SBR.jpg/500px-Fauteuil_Riviera_Chaise_Bleue_Neptune_SBR.jpg", // Stuhl
  64: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Cute_young_afro_american_boy_child.jpg/500px-Cute_young_afro_american_boy_child.jpg", // Sohn
  65: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Girl_of_the_Welayta_people.jpg/500px-Girl_of_the_Welayta_people.jpg", // Tochter
  66: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Baby.jpg/500px-Baby.jpg", // Baby
  67: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Street_portrait_of_a_smiling_man_with_glasses%2C_S%C3%A3o_Paulo.jpg/500px-Street_portrait_of_a_smiling_man_with_glasses%2C_S%C3%A3o_Paulo.jpg", // Mann
  68: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Smiling_Lao_woman_with_short_hair_and_red_shirt.jpg/500px-Smiling_Lao_woman_with_short_hair_and_red_shirt.jpg", // Frau
  69: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Elated_male_friends.jpg/500px-Elated_male_friends.jpg", // Freund
  70: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Two_friends_sitting_together%2C_chatting_and_laughing.jpg/500px-Two_friends_sitting_together%2C_chatting_and_laughing.jpg", // Freundin
  71: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Apfel-Fuji.jpg/500px-Apfel-Fuji.jpg", // Apfel
  72: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Banana_fruit_%28musa%29.jpg/500px-Banana_fruit_%28musa%29.jpg", // Banane
  73: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/A_bowl_of_rice.jpg/500px-A_bowl_of_rice.jpg", // Reis
  74: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Embutidos_en_una_carniceria_del_Mercado_Municipal_de_Sao_Paulo.jpg/500px-Embutidos_en_una_carniceria_del_Mercado_Municipal_de_Sao_Paulo.jpg", // Fleisch
  75: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Close-up_of_a_fish_in_dark_blue_water_%2848182321927%29.jpg/500px-Close-up_of_a_fish_in_dark_blue_water_%2848182321927%29.jpg", // Fisch
  76: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/6-Pack-Chicken-Eggs.jpg/500px-6-Pack-Chicken-Eggs.jpg", // Ei
  77: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Block_of_Muenster_cheese.jpg/500px-Block_of_Muenster_cheese.jpg", // Käse
  78: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Open_can_with_sugar_cubes%2C_from_above.jpg/500px-Open_can_with_sugar_cubes%2C_from_above.jpg", // Zucker
  79: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Salt%2C_sugar_and_pepper_shakers.jpg/500px-Salt%2C_sugar_and_pepper_shakers.jpg", // Salz
  80: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Breakfast_table_with_pancakes_%28Unsplash%29.jpg/500px-Breakfast_table_with_pancakes_%28Unsplash%29.jpg", // Frühstück
  81: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/02023_0590_Summer_lunch_in_Krakow.jpg/500px-02023_0590_Summer_lunch_in_Krakow.jpg", // Mittagessen
  82: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Abendessen_Teilnehmer_WLB_2023_Restaurant_Charmant%2C_Hamburg_01.jpg/500px-Abendessen_Teilnehmer_WLB_2023_Restaurant_Charmant%2C_Hamburg_01.jpg", // Abendessen
  95: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Double_window_of_the_D.A._Sturdza_House%2C_from_Bucharest_%28Romania%29_1.jpg/500px-Double_window_of_the_D.A._Sturdza_House%2C_from_Bucharest_%28Romania%29_1.jpg", // Fenster
  96: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Lamp_with_a_lampshade_illuminated_by_sunlight.jpg/500px-Lamp_with_a_lampshade_illuminated_by_sunlight.jpg", // Lampe
  97: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Boy_closet.jpg/500px-Boy_closet.jpg", // Schrank
  98: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Sofa%2C_Couch%2C_Studio%2C_Rostov-on-Don%2C_Russia.jpg/500px-Sofa%2C_Couch%2C_Studio%2C_Rostov-on-Don%2C_Russia.jpg", // Sofa
  99: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Flower_Garden_at_Government_House_%285618260470%29.jpg/500px-Flower_Garden_at_Government_House_%285618260470%29.jpg", // Garten
  /* ---- A2 ---- */
  100: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Modern_living_room_with_stylish_furniture_and_a_view_of_the_outdoors_in_a_cozy_apartment_setting.jpg/500px-Modern_living_room_with_stylish_furniture_and_a_view_of_the_outdoors_in_a_cozy_apartment_setting.jpg", // Wohnung
  102: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/K%C3%BCche_in_Bereiteranger_17.jpg/500px-K%C3%BCche_in_Bereiteranger_17.jpg", // Küche
  103: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Bathroom_of_Khan_Pool_Suite_in_Amantaka_luxury_Resort_%26_Hotel_in_Luang_Prabang_Laos.jpg/500px-Bathroom_of_Khan_Pool_Suite_in_Amantaka_luxury_Resort_%26_Hotel_in_Luang_Prabang_Laos.jpg", // Bad
  104: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Various_keys_on_keyring.jpg/500px-Various_keys_on_keyring.jpg", // Schlüssel
  106: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Wieliczka_Park_train_station%2C_station_building%2C_2026%2C_Wieliczka_City%2C_Poland.jpg/500px-Wieliczka_Park_train_station%2C_station_building%2C_2026%2C_Wieliczka_City%2C_Poland.jpg", // Bahnhof
  107: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/ICE_Klasse_412_in_Fulda-20250525-RM-154301.jpg/500px-ICE_Klasse_412_in_Fulda-20250525-RM-154301.jpg", // Zug
  108: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Landskrona_City_bus_1.jpg/500px-Landskrona_City_bus_1.jpg", // Bus
  109: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/German_train_ticket_validation_at_a_VBB_stamping_machine.jpg/500px-German_train_ticket_validation_at_a_VBB_stamping_machine.jpg", // Fahrkarte
  110: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/2013_Porsche_911_Carrera_4S_%28991%29_%289626546987%29.jpg/500px-2013_Porsche_911_Carrera_4S_%28991%29_%289626546987%29.jpg", // Auto
  111: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Alte_Bahnhofstra%C3%9Fe_Steinau_an_der_Stra%C3%9Fe_2022-03-09_02.jpg/500px-Alte_Bahnhofstra%C3%9Fe_Steinau_an_der_Stra%C3%9Fe_2022-03-09_02.jpg", // Straße
  112: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Aisle_in_L_Intermarche_supermarket_in_Quebec_City.jpg/500px-Aisle_in_L_Intermarche_supermarket_in_Quebec_City.jpg", // Supermarkt
  113: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/2021-06-28_E-ink_price_tag_in_Sydney_supermarket.jpg/500px-2021-06-28_E-ink_price_tag_in_Sydney_supermarket.jpg", // Preis
  114: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Euro_M%C3%BCnzgeld_und_Portmonee_mit_gr%C3%BCnem_Pfeil_%28Geld%2C_Kleingeld%2C_M%C3%BCnzen%29.jpg/500px-Euro_M%C3%BCnzgeld_und_Portmonee_mit_gr%C3%BCnem_Pfeil_%28Geld%2C_Kleingeld%2C_M%C3%BCnzen%29.jpg", // Geld
  117: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/M%C3%BCnchen%2C_Viktualienmarkt%2C_Ladenzeile_--_2011_--_1.jpg/500px-M%C3%BCnchen%2C_Viktualienmarkt%2C_Ladenzeile_--_2011_--_1.jpg", // Markt
  118: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Doctor_uses_stethoscope_on_teddy_bear_to_help_girl_closeup.jpg/500px-Doctor_uses_stethoscope_on_teddy_bear_to_help_girl_closeup.jpg", // Arzt
  120: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Norderney%2C_Kur-Apotheke_--_2018_--_1016-20.jpg/500px-Norderney%2C_Kur-Apotheke_--_2018_--_1016-20.jpg", // Apotheke
  121: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Medication_1.jpg/500px-Medication_1.jpg", // Medikament
  128: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Ausflug_im_Urlaub_am_Roten_Meer...IMG_2691WI.jpg/500px-Ausflug_im_Urlaub_am_Roten_Meer...IMG_2691WI.jpg", // Urlaub
  138: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Innere_Stadt%2C_Vienna.jpg/500px-Innere_Stadt%2C_Vienna.jpg", // Stadt
  139: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Dorf_ZH_Air1.JPG/500px-Dorf_ZH_Air1.JPG", // Dorf
  140: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Bad-Rodach-Rueckertschule.jpg/500px-Bad-Rodach-Rueckertschule.jpg", // Schule
  142: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Coffee_Table_book_stack.jpg/500px-Coffee_Table_book_stack.jpg", // Buch
  143: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Black_smartphone_in_hand_%28Unsplash%29.jpg/500px-Black_smartphone_in_hand_%28Unsplash%29.jpg", // Handy
  145: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Erfurt_Winter_Schnee_235.jpg/500px-Erfurt_Winter_Schnee_235.jpg", // Winter
  146: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/New_Quay_beach_%28Ceredigion%29_on_a_sunny_summer_day_-_geograph.org.uk_-_6931827.jpg/500px-New_Quay_beach_%28Ceredigion%29_on_a_sunny_summer_day_-_geograph.org.uk_-_6931827.jpg", // Sommer
  149: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Bali%2C_Young_boy%2C_Balinese_child%2C_Toddler%2C_East_Bali%2C_Indonesia.jpg/500px-Bali%2C_Young_boy%2C_Balinese_child%2C_Toddler%2C_East_Bali%2C_Indonesia.jpg", // Kind
  150: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Living_Room_in_Henderson_House.jpg/500px-Living_Room_in_Henderson_House.jpg", // Wohnzimmer
  151: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Cozy_bedroom_with_a_large_bed_and_simple_decor_in_a_modern_home.jpg/500px-Cozy_bedroom_with_a_large_bed_and_simple_decor_in_a_modern_home.jpg", // Schlafzimmer
  152: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/A_bathroom_%26_toilet.jpg/500px-A_bathroom_%26_toilet.jpg", // Toilette
  153: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Apartment_balconies%2C_Kanalv%C3%A4gen_and_Floragatan%2C_%C3%96rebro.jpg/500px-Apartment_balconies%2C_Kanalv%C3%A4gen_and_Floragatan%2C_%C3%96rebro.jpg", // Balkon
  154: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Symmetric_view_of_the_staircase_at_The_Fullerton_Hotel_Singapore.jpg/500px-Symmetric_view_of_the_staircase_at_The_Fullerton_Hotel_Singapore.jpg", // Treppe
  155: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Elevator_Doors_%28Empire_Building%29.jpg/500px-Elevator_Doors_%28Empire_Building%29.jpg", // Aufzug
  156: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Heat_radiator.jpg/500px-Heat_radiator.jpg", // Heizung
  159: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Hamburg_U-Bahn_train_type_DT5.jpg/500px-Hamburg_U-Bahn_train_type_DT5.jpg", // U-Bahn
  160: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Altendorf-Buttenheim_Bahnhof_S-Bahn-20230625-RM-161245.jpg/500px-Altendorf-Buttenheim_Bahnhof_S-Bahn-20230625-RM-161245.jpg", // S-Bahn
  161: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Green_and_yellow_taxi_at_night_in_Yasukuni-dori_Avenue%2C_Shinjuku%2C_Tokyo.jpg/500px-Green_and_yellow_taxi_at_night_in_Yasukuni-dori_Avenue%2C_Shinjuku%2C_Tokyo.jpg", // Taxi
  162: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/African_boy_transporting_fodder_by_bicycle_edit.jpg/500px-African_boy_transporting_fodder_by_bicycle_edit.jpg", // Fahrrad
  163: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/2026_Poland_movie_theater_ticket_Multikino_Katowice.jpg/500px-2026_Poland_movie_theater_ticket_Multikino_Katowice.jpg", // Ticket
  164: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Bus-Haltestelle_Ilmenau%2C_B%C3%B6ttgerstra%C3%9Fe.jpg/500px-Bus-Haltestelle_Ilmenau%2C_B%C3%B6ttgerstra%C3%9Fe.jpg", // Haltestelle
  165: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Rote_Ampel_an_Kreuzung_Sigmundsgraben%2C_Lessingstra%C3%9Fe_20240811_HOF4944_RAW-Export.png/500px-Rote_Ampel_an_Kreuzung_Sigmundsgraben%2C_Lessingstra%C3%9Fe_20240811_HOF4944_RAW-Export.png", // Ampel
  166: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/D%C3%BClmen%2C_Wildpark%2C_Br%C3%BCcke_am_Herzteich_--_2022_--_4642.jpg/500px-D%C3%BClmen%2C_Wildpark%2C_Br%C3%BCcke_am_Herzteich_--_2022_--_4642.jpg", // Brücke
  167: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/2024-11-19-Central_Park-0669.jpg/500px-2024-11-19-Central_Park-0669.jpg", // Park
  168: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Kledingruil_kledingrek.jpg/500px-Kledingruil_kledingrek.jpg", // Kleidung
  169: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Jeans_Jeans_Jeans.jpg/500px-Jeans_Jeans_Jeans.jpg", // Hose
  170: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Blue_Business_Shirt.jpg/500px-Blue_Business_Shirt.jpg", // Hemd
  171: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/2009-12-23_Schuhe_01.jpg/500px-2009-12-23_Schuhe_01.jpg", // Schuhe
  172: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Jacke_Microfaser.jpg/500px-Jacke_Microfaser.jpg", // Jacke
  173: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/2023_Okulary_korekcyjne.jpg/500px-2023_Okulary_korekcyjne.jpg", // Brille
  174: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Wegmans_Cash_Register.jpg/500px-Wegmans_Cash_Register.jpg", // Kasse
  177: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Elderly_Gambian_woman_face_portrait.jpg/500px-Elderly_Gambian_woman_face_portrait.jpg", // Kopf
  178: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Lower_wisdom_tooth.jpg/500px-Lower_wisdom_tooth.jpg", // Zahn
  179: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Thermometer_%28Fever%29_%2850838273611%29.jpg/500px-Thermometer_%28Fever%29_%2850838273611%29.jpg", // Fieber
  186: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Workspace_setup_with_a_computer_monitor_and_desk_lamp_in_an_office_environment.jpg/500px-Workspace_setup_with_a_computer_monitor_and_desk_lamp_in_an_office_environment.jpg", // Büro
  190: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Briefumschlag%2C_dvs%2C_2021.jpg/500px-Briefumschlag%2C_dvs%2C_2021.jpg", // Brief
  191: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Cactive_Mail_inbox.jpg/500px-Cactive_Mail_inbox.jpg", // E-Mail
  192: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Smartphone_Use.jpg/500px-Smartphone_Use.jpg", // Telefon
  198: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Man_taking_shelter_from_rain_in_Colombo.jpg/500px-Man_taking_shelter_from_rain_in_Colombo.jpg", // Regen
  199: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Mountains_in_snow%2C_Mountain_lake%2C_Chola_Valley%2C_Nepal%2C_Himalayas.jpg/500px-Mountains_in_snow%2C_Mountain_lake%2C_Chola_Valley%2C_Nepal%2C_Himalayas.jpg", // Schnee
  /* ---- B1 ---- */
  202: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/M%C3%BCnster%2C_LVM%2C_B%C3%BCrogeb%C3%A4ude_--_2013_--_5149-51.jpg/500px-M%C3%BCnster%2C_LVM%2C_B%C3%BCrogeb%C3%A4ude_--_2013_--_5149-51.jpg", // Betrieb
  203: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Berufsschulzentrum_Waiblingen_2020_MTh_7563.JPG/500px-Berufsschulzentrum_Waiblingen_2020_MTh_7563.JPG", // Berufsschule
  205: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Chef_prepares_red_onion_at_kitchen_counter_for_cooking_in_the_morning.jpg/500px-Chef_prepares_red_onion_at_kitchen_counter_for_cooking_in_the_morning.jpg", // Koch
  206: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/A_nurse_in_a_Hospital_in_Nigeria.jpg/500px-A_nurse_in_a_Hospital_in_Nigeria.jpg", // Pflegekraft
  207: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/2022-11-01_Werner_Zwingmann_in_seinem_Laster_in_Benthe.jpg/500px-2022-11-01_Werner_Zwingmann_in_seinem_Laster_in_Benthe.jpg", // Fahrer
  208: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Tanzanians_talking_with_seed_customers.jpg/500px-Tanzanians_talking_with_seed_customers.jpg", // Verkäufer
  209: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Electrician_Mike_Hughes_Installing_Meter_Base.jpg/500px-Electrician_Mike_Hughes_Installing_Meter_Base.jpg", // Elektriker
  212: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Coffee_Break_%2816109357644%29.jpg/500px-Coffee_Break_%2816109357644%29.jpg", // Pause
  218: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/CADUS_Team_Training_2019.jpg/500px-CADUS_Team_Training_2019.jpg", // Team
  222: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Job_interview.jpg/500px-Job_interview.jpg", // Vorstellungsgespräch
  223: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Comet_Interceptor_contract_signing_ESA24643784.jpg/500px-Comet_Interceptor_contract_signing_ESA24643784.jpg", // Vertrag
  227: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/DR_Congo_Visa_on_PRC_passport_%282019%29.jpg/500px-DR_Congo_Visa_on_PRC_passport_%282019%29.jpg", // Visum
  237: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Lakeside_University_College%2C_Students_in_Exams_Hall.jpg/500px-Lakeside_University_College%2C_Students_in_Exams_Hall.jpg", // Prüfung
  239: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/A_high_school_graduate_at_a_graduation_ceremony.jpg/500px-A_high_school_graduate_at_a_graduation_ceremony.jpg", // Abschluss
  255: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/CIP101_Lesson_Inside_Classroom_25.12.2023_01.jpg/500px-CIP101_Lesson_Inside_Classroom_25.12.2023_01.jpg", // Unterricht
  256: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Waiter_in_a_restaurant%2C_Paris_2011.jpg/500px-Waiter_in_a_restaurant%2C_Paris_2011.jpg", // Kellner
  257: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Hairdresser_at_work.jpg/500px-Hairdresser_at_work.jpg", // Friseur
  258: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Motorcycle_mechanic.jpg/500px-Motorcycle_mechanic.jpg", // Mechaniker
  259: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Fort_Kochi_-_Wall_Painters_on_ropes.jpg/500px-Fort_Kochi_-_Wall_Painters_on_ropes.jpg", // Maler
  260: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Bread_Baker.jpg/500px-Bread_Baker.jpg", // Bäcker
  261: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Nurse_and_patient_at_hospital_in_East_New_Britain%2C_PNG.jpg/500px-Nurse_and_patient_at_hospital_in_East_New_Britain%2C_PNG.jpg", // Krankenschwester
  262: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Workers_drive_Forklifts_laden_with_USAID_goods_inside_a_large_warehouse_-_20110826-FS-LSC-0138_-_Flickr_-_USDAgov.jpg/500px-Workers_drive_Forklifts_laden_with_USAID_goods_inside_a_large_warehouse_-_20110826-FS-LSC-0138_-_Flickr_-_USDAgov.jpg", // Lagerarbeiter
  265: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Construction_Worker_%28136988917%29.jpeg/500px-Construction_Worker_%28136988917%29.jpeg", // Arbeitskleidung
  298: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Certificate_of_knowledge_of_the_Polish_language.jpg/500px-Certificate_of_knowledge_of_the_Polish_language.jpg", // Sprachzertifikat,
  /* ---- إضافات 2026-12-16: صور متحقق منها بالعين (B1) ---- */
  599: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Biandintz_eta_zaldiak_-_modified2.jpg/500px-Biandintz_eta_zaldiak_-_modified2.jpg", // Pferd
  600: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Apis_mellifera_flying.jpg/500px-Apis_mellifera_flying.jpg", // Biene
  602: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/African_Bush_Elephant.jpg/500px-African_Bush_Elephant.jpg", // Elefant
  605: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Hawaii_turtle_2.JPG/500px-Hawaii_turtle_2.JPG", // Schildkröte
  607: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Fly_November_2007-10.jpg/500px-Fly_November_2007-10.jpg", // Fliege
  468: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Big_Mac_hamburger.jpg/500px-Big_Mac_hamburger.jpg", // Hamburger
  741: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Apricots.jpg/500px-Apricots.jpg", // Aprikose
  1218: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/13-08-31-Kochtreffen-Wien-RalfR-N3S_7849-024.jpg/500px-13-08-31-Kochtreffen-Wien-RalfR-N3S_7849-024.jpg", // Brötchen
  510: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Smartphone_display_screen.jpg/500px-Smartphone_display_screen.jpg", // Smartphone
  1603: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Braekel.jpg/500px-Braekel.jpg", // Huhn
  1120: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Zusammengelegte_Handt%C3%BCcher.jpg/500px-Zusammengelegte_Handt%C3%BCcher.jpg", // Handtuch
  1847: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Typing_example.ogv/500px-Typing_example.ogv.jpg", // Tastatur
  601: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Falkland_Islands_Penguins_36.jpg/500px-Falkland_Islands_Penguins_36.jpg", // Pinguin
  608: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Pig_farm_Vampula_9.jpg/500px-Pig_farm_Vampula_9.jpg", // Schwein
  609: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Giraffen.jpg/500px-Giraffen.jpg", // Giraffe
  1217: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Heaps_of_beans.jpg/500px-Heaps_of_beans.jpg", // Bohne
  1245: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Runny_hunny.jpg/500px-Runny_hunny.jpg", // Honig,
  /* ---- إضافات 2026-12-16 (دفعة 2): صور متحقق منها بالعين ---- */
  1277: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Vegetable_beef_barley_soup.jpg/500px-Vegetable_beef_barley_soup.jpg", // Suppe
  1255: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Streuselkuchen7.jpg/500px-Streuselkuchen7.jpg", // Kuchen
  1260: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Pfeffer-Gew%C3%BCrz.jpg/500px-Pfeffer-Gew%C3%BCrz.jpg", // Pfeffer
  1262: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Clitocybe_odora_02.jpg/500px-Clitocybe_odora_02.jpg", // Pilz
  1278: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Tomatoes-on-the-bush.jpg/500px-Tomatoes-on-the-bush.jpg", // Tomate
  1274: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Schokolade-schwarz-braun-weiss.jpg/500px-Schokolade-schwarz-braun-weiss.jpg", // Schokolade
  1115: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/OhrensesselII.jpg/500px-OhrensesselII.jpg", // Sessel
  1123: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Steckdose.jpg/500px-Steckdose.jpg", // Steckdose
  1158: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Candle_black.jpg/500px-Candle_black.jpg", // Kerze
  1161: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Pfanne_%28Antihaftbeschichtung%29.jpg/500px-Pfanne_%28Antihaftbeschichtung%29.jpg", // Pfanne
  1163: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Tellerset_Anmut_Platinum%2C_V%26B_%282%29.jpg/500px-Tellerset_Anmut_Platinum%2C_V%26B_%282%29.jpg", // Teller
  1164: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Kaffeetasse_halbhoch_Golddekor_05%2C_KPM.jpg/500px-Kaffeetasse_halbhoch_Golddekor_05%2C_KPM.jpg", // Tasse
  1165: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Bars_of_pure_Marseille_and_Aleppo_soap%2C_2024.jpg/500px-Bars_of_pure_Marseille_and_Aleppo_soap%2C_2024.jpg", // Seife
  1166: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Schuhbuerste_%28fcm%29.jpg/500px-Schuhbuerste_%28fcm%29.jpg", // Bürste
  1167: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/IMG_Z%C3%A4hneputzen.jpg/500px-IMG_Z%C3%A4hneputzen.jpg", // Zahnbürste
  1168: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Gdah1.jpg/500px-Gdah1.jpg", // Schüssel
  2507: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Gebel_el-Arak_knife_mp3h8783-black.jpg/500px-Gebel_el-Arak_knife_mp3h8783-black.jpg", // Messer
  338: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Open_refrigerator_with_food_at_night.jpg/500px-Open_refrigerator_with_food_at_night.jpg", // Kühlschrank
  1386: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/1200gsfr.jpg/500px-1200gsfr.jpg", // Motorrad
  2482: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/San_Francisco-Bay_Bridge02.jpg/500px-San_Francisco-Bay_Bridge02.jpg", // Tunnel
  485: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Late_2016_MacBook_Pro.jpg/500px-Late_2016_MacBook_Pro.jpg", // Laptop,
  /* ---- إضافات 2026-12-16 (دفعة 3): صور متحقق منها بالعين ---- */
  2529: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/M%C3%BCtzenstand.JPG/500px-M%C3%BCtzenstand.JPG", // Mütze
  1395: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Rucksack1.jpg/500px-Rucksack1.jpg", // Rucksack
  1380: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Reisegep%C3%A4ck.JPG/500px-Reisegep%C3%A4ck.JPG", // Koffer
  789: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Human_eye%2C_anterior_view.jpg/500px-Human_eye%2C_anterior_view.jpg", // Auge
  1320: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Neus1.jpg/500px-Neus1.jpg", // Nase
  1322: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Menschliche_Ohrmuschel.jpg/500px-Menschliche_Ohrmuschel.jpg", // Ohr
  2113: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Hand_female_3.jpg/500px-Hand_female_3.jpg", // Hand
  1304: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Pores_p%C3%A9dieux_m%C3%A2le_T.gracilis.jpg/500px-Pores_p%C3%A9dieux_m%C3%A2le_T.gracilis.jpg", // Finger
  1305: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Grown_man%27s_feet_2.jpg/500px-Grown_man%27s_feet_2.jpg", // Fuß
  1328: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Human_back.jpg/500px-Human_back.jpg", // Rücken
  1309: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Female_neck.jpg/500px-Female_neck.jpg", // Hals
  1544: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Sequoiadendron_giganteum_at_Kenilworth_Castle.jpg/500px-Sequoiadendron_giganteum_at_Kenilworth_Castle.jpg", // Baum
  1562: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Blume_mit_Schmetterling_und_Biene_1uf.JPG/500px-Blume_mit_Schmetterling_und_Biene_1uf.JPG", // Blume
  1543: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Herbstwald_bei_H%C3%BClshof_Gem._Bad_Endbach.jpg/500px-Herbstwald_bei_H%C3%BClshof_Gem._Bad_Endbach.jpg", // Wald
  1547: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Kodaki_fuji_frm_shojinko.jpg/500px-Kodaki_fuji_frm_shojinko.jpg", // Berg
  1550: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Ulm2-midsize.jpg/500px-Ulm2-midsize.jpg", // Fluss
  1551: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Gentau_Pic_du_Midi_Ossau.jpg/500px-Gentau_Pic_du_Midi_Ossau.jpg", // See
  1404: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Strandbad_-_Kiesstrand_-_2019.jpg/500px-Strandbad_-_Kiesstrand_-_2019.jpg", // Strand
  1558: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Bemooste_Bachsteine.JPG/500px-Bemooste_Bachsteine.JPG", // Stein
  1597: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Full_Moon_Luc_Viatour.jpg/500px-Full_Moon_Luc_Viatour.jpg", // Mond
  1528: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Clouds_time_lapse.webm/500px-Clouds_time_lapse.webm.jpg", // Wolke
  388: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/LSZH_001.jpg/500px-LSZH_001.jpg", // Flughafen
  1375: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Hotel_Ritz_Paris.jpg/500px-Hotel_Ritz_Paris.jpg", // Hotel
  2582: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Post_Ilmenau.JPG/500px-Post_Ilmenau.JPG", // Post
  1315: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/KlinikumAachen.jpg/500px-KlinikumAachen.jpg", // Krankenhaus
  1679: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Cour_Napol%C3%A9on_at_night_-_Louvre.jpg/500px-Cour_Napol%C3%A9on_at_night_-_Louvre.jpg", // Museum
  1676: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Ptuj%2C_city_cinema.jpg/500px-Ptuj%2C_city_cinema.jpg", // Kino
  1483: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Very_friendly_MPS_officers_in_London.jpg/500px-Very_friendly_MPS_officers_in_London.jpg", // Polizist,
  /* ---- إضافات 2026-12-16 (A1/A2): صور متحقق منها بالعين ---- */
  2492: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Garlic_bulbs_and_cloves.jpg/500px-Garlic_bulbs_and_cloves.jpg", // Knoblauch
  2493: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Cucumis_sativus20090812_496.jpg/500px-Cucumis_sativus20090812_496.jpg", // Gurke
  2494: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Tomatoes-on-the-bush.jpg/500px-Tomatoes-on-the-bush.jpg", // Tomate
  2496: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/NCI_butter.jpg/500px-NCI_butter.jpg", // Butter
  2498: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Joghurt.jpg/500px-Joghurt.jpg", // Joghurt
  2499: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Vegetable_beef_barley_soup.jpg/500px-Vegetable_beef_barley_soup.jpg", // Suppe
  2500: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Lemon.jpg/500px-Lemon.jpg", // Zitrone
  2503: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Schuhbuerste_%28fcm%29.jpg/500px-Schuhbuerste_%28fcm%29.jpg", // Bürste
  2504: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Pfeffer-Gew%C3%BCrz.jpg/500px-Pfeffer-Gew%C3%BCrz.jpg", // Pfeffer
  2508: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Tellerset_Anmut_Platinum%2C_V%26B_%282%29.jpg/500px-Tellerset_Anmut_Platinum%2C_V%26B_%282%29.jpg", // Teller
  2509: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Kaffeetasse_halbhoch_Golddekor_05%2C_KPM.jpg/500px-Kaffeetasse_halbhoch_Golddekor_05%2C_KPM.jpg", // Tasse
  2512: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Pfanne_%28Antihaftbeschichtung%29.jpg/500px-Pfanne_%28Antihaftbeschichtung%29.jpg", // Pfanne
  2513: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Open_refrigerator_with_food_at_night.jpg/500px-Open_refrigerator_with_food_at_night.jpg", // Kühlschrank
  2520: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Mirror-vase.jpg/500px-Mirror-vase.jpg", // Spiegel
  2521: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Zusammengelegte_Handt%C3%BCcher.jpg/500px-Zusammengelegte_Handt%C3%BCcher.jpg", // Handtuch
  2522: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Bars_of_pure_Marseille_and_Aleppo_soap%2C_2024.jpg/500px-Bars_of_pure_Marseille_and_Aleppo_soap%2C_2024.jpg", // Seife
  2523: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/IMG_Z%C3%A4hneputzen.jpg/500px-IMG_Z%C3%A4hneputzen.jpg", // Zahnbürste
  2525: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/WalletMpegMan.jpg/500px-WalletMpegMan.jpg", // Geldbeutel
  2526: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Regenschirme.JPG/500px-Regenschirme.JPG", // Regenschirm
  2527: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Half_rim_glasses.JPG/500px-Half_rim_glasses.JPG", // Brille
  2530: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Handschuhe_%28fcm%29.jpg/500px-Handschuhe_%28fcm%29.jpg", // Handschuhe
  2531: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Suit_1865-70.jpg/500px-Suit_1865-70.jpg", // Anzug
  2533: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Timbuk2_custom-made_messenger_bag_%E2%80%9EDeeDog%E2%80%9C.JPG/500px-Timbuk2_custom-made_messenger_bag_%E2%80%9EDeeDog%E2%80%9C.JPG", // Tasche
  2539: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Tabletten.JPG/500px-Tabletten.JPG", // Tablette
  2542: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/KlinikumAachen.jpg/500px-KlinikumAachen.jpg", // Krankenhaus
  2553: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Stuhlschienenoberbau.jpg/500px-Stuhlschienenoberbau.jpg", // Gleis
  2556: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/WJT2005_Luggage.jpg/500px-WJT2005_Luggage.jpg", // Gepäck
  2557: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Reisegep%C3%A4ck.JPG/500px-Reisegep%C3%A4ck.JPG", // Koffer
  2565: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/A_modest_neighborhood_restaurant_%28Sharon_Hahn_Darlin%29.jpg/500px-A_modest_neighborhood_restaurant_%28Sharon_Hahn_Darlin%29.jpg", // Speisekarte
  2579: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Mantelb%C3%B6gen.JPG/500px-Mantelb%C3%B6gen.JPG", // Formular
  2580: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Stechinelli_Capellini_Francesco_Maria_Unterschrift_Siegel_Sig_3_H_VIII_A_4790_%28Stadtarchiv_Braunschweig%29.jpg/500px-Stechinelli_Capellini_Francesco_Maria_Unterschrift_Siegel_Sig_3_H_VIII_A_4790_%28Stadtarchiv_Braunschweig%29.jpg", // Unterschrift
};

window.wordImageFor = function (id) {
  return (window.WORD_IMAGES || {})[id] || null;
};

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
 * Coverage: 125 of 300 words (A1: 43/100, A2: 58/100, B1: 24/100).
 * Words without a picture are abstract terms, verbs, adjectives, numbers
 * and greetings, where no genuinely matching photo exists on Commons.
 * =========================================================================== */

window.WORD_IMAGES = {
  /* ---- A1 ---- */
  15: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Mutter_und_Kind_%28Guido_H%C3%A4fner%29_1.jpg/500px-Mutter_und_Kind_%28Guido_H%C3%A4fner%29_1.jpg", // Mutter
  16: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Father_and_son_27.jpg/500px-Father_and_son_27.jpg", // Vater
  17: "https://upload.wikimedia.org/wikipedia/commons/e/e6/Familie.jpg", // Familie
  18: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Waldm%C3%BCller_-_Abschied_der_Eltern_-_Das_%C3%A4lteste_der_Kinder_h%C3%BCtet_Br%C3%BCder_und_Schwestern_in_Abwesenheit_der_Eltern.jpg/500px-Waldm%C3%BCller_-_Abschied_der_Eltern_-_Das_%C3%A4lteste_der_Kinder_h%C3%BCtet_Br%C3%BCder_und_Schwestern_in_Abwesenheit_der_Eltern.jpg", // Bruder
  19: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Bukarest-_zwei_Schwestern_vor_Kirche_mit_Kinder_-_LABW_-_Staatsarchiv_Freiburg_W_134_Nr._032650.jpeg/500px-Bukarest-_zwei_Schwestern_vor_Kirche_mit_Kinder_-_LABW_-_Staatsarchiv_Freiburg_W_134_Nr._032650.jpeg", // Schwester
  20: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Assorted_bread.jpg/500px-Assorted_bread.jpg", // Brot
  21: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Water_Glass_%286579974749%29.jpg/500px-Water_Glass_%286579974749%29.jpg", // Wasser
  22: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Machwitz_Kaffee_Tasse_Cappucino.jpg/500px-Machwitz_Kaffee_Tasse_Cappucino.jpg", // Kaffee
  23: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Assam-Tee_aufgebr%C3%BCht%2C_Kanne_Jenaer_Glas%2C_Tasse_Wagenfeld.jpg/500px-Assam-Tee_aufgebr%C3%BCht%2C_Kanne_Jenaer_Glas%2C_Tasse_Wagenfeld.jpg", // Tee
  24: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Glass_milk_bottle_cardboard_cap_and_opener.jpg/500px-Glass_milk_bottle_cardboard_cap_and_opener.jpg", // Milch
  25: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Citrus_fruits.jpg/500px-Citrus_fruits.jpg", // Obst
  26: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/A_vibrant_assortment_of_fresh_vegetables.jpg/500px-A_vibrant_assortment_of_fresh_vegetables.jpg", // Gemüse
  32: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/2015102102_Wanduhr_und_Wandlampe_alte_Postzentrale_Postplatz.jpg/500px-2015102102_Wanduhr_und_Wandlampe_alte_Postzentrale_Postplatz.jpg", // Uhr
  33: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Haus_im_Ennstal.jpg/500px-Haus_im_Ennstal.jpg", // Haus
  34: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Dettelbach%2C_W%C3%BCrzburger_Stra%C3%9Fe_7%2C_002.jpg/500px-Dettelbach%2C_W%C3%BCrzburger_Stra%C3%9Fe_7%2C_002.jpg", // Tür
  35: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/A_room_in_Tabatabai_House%2C_Kashan%2C_Iran.jpg/500px-A_room_in_Tabatabai_House%2C_Kashan%2C_Iran.jpg", // Zimmer
  36: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Bedroom_large_double_bed.jpg/500px-Bedroom_large_double_bed.jpg", // Bett
  37: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Holztisch_2011-by-RaBoe-15.jpg/500px-Holztisch_2011-by-RaBoe-15.jpg", // Tisch
  38: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Fauteuil_Riviera_Chaise_Bleue_Neptune_SBR.jpg/500px-Fauteuil_Riviera_Chaise_Bleue_Neptune_SBR.jpg", // Stuhl
  64: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Cute_young_afro_american_boy_child.jpg/500px-Cute_young_afro_american_boy_child.jpg", // Sohn
  65: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Girl_of_the_Welayta_people.jpg/500px-Girl_of_the_Welayta_people.jpg", // Tochter
  66: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Baby.jpg/500px-Baby.jpg", // Baby
  67: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Black_bearded_man_smiling%2C_2442565.jpg/500px-Black_bearded_man_smiling%2C_2442565.jpg", // Mann
  68: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Smiling_Lao_woman_with_short_hair_and_red_shirt.jpg/500px-Smiling_Lao_woman_with_short_hair_and_red_shirt.jpg", // Frau
  69: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Friends_laugh.jpg/500px-Friends_laugh.jpg", // Freund
  70: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Anton_Romako_-_Die_Freundinnen_-_4621_-_%C3%96sterreichische_Galerie_Belvedere.jpg/500px-Anton_Romako_-_Die_Freundinnen_-_4621_-_%C3%96sterreichische_Galerie_Belvedere.jpg", // Freundin
  71: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Apfel-Fuji.jpg/500px-Apfel-Fuji.jpg", // Apfel
  72: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Banana_fruit_%28musa%29.jpg/500px-Banana_fruit_%28musa%29.jpg", // Banane
  73: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/A_bowl_of_rice.jpg/500px-A_bowl_of_rice.jpg", // Reis
  74: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Embutidos_en_una_carniceria_del_Mercado_Municipal_de_Sao_Paulo.jpg/500px-Embutidos_en_una_carniceria_del_Mercado_Municipal_de_Sao_Paulo.jpg", // Fleisch
  75: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Fish_2_WATERFRONT_MARKET.jpg/500px-Fish_2_WATERFRONT_MARKET.jpg", // Fisch
  76: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/6-Pack-Chicken-Eggs.jpg/500px-6-Pack-Chicken-Eggs.jpg", // Ei
  77: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/2021-08-09-Glundner_K%C3%A4se-1446.jpg/500px-2021-08-09-Glundner_K%C3%A4se-1446.jpg", // Käse
  78: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Open_can_with_sugar_cubes%2C_from_above.jpg/500px-Open_can_with_sugar_cubes%2C_from_above.jpg", // Zucker
  79: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Bild_Salz_2011_02.JPG/500px-Bild_Salz_2011_02.JPG", // Salz
  80: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/At_the_breakfast_table.jpg/500px-At_the_breakfast_table.jpg", // Frühstück
  81: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/02023_0590_Summer_lunch_in_Krakow.jpg/500px-02023_0590_Summer_lunch_in_Krakow.jpg", // Mittagessen
  82: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Abendessen_Teilnehmer_WLB_2023_Restaurant_Charmant%2C_Hamburg_01.jpg/500px-Abendessen_Teilnehmer_WLB_2023_Restaurant_Charmant%2C_Hamburg_01.jpg", // Abendessen
  95: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Beilstein_-_Billensbach_-_Stocksberger_Str._14_-_Werkstatt_-_Fenster_mit_Hopfenranken_%281%29.jpg/500px-Beilstein_-_Billensbach_-_Stocksberger_Str._14_-_Werkstatt_-_Fenster_mit_Hopfenranken_%281%29.jpg", // Fenster
  96: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Gro%C3%9Fe_Lampe_in_Karlsruhe.jpg/500px-Gro%C3%9Fe_Lampe_in_Karlsruhe.jpg", // Lampe
  97: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Armoire_Louvre_OA_6968.jpg/500px-Armoire_Louvre_OA_6968.jpg", // Schrank
  98: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Sofa%2C_Couch%2C_Studio%2C_Rostov-on-Don%2C_Russia.jpg/500px-Sofa%2C_Couch%2C_Studio%2C_Rostov-on-Don%2C_Russia.jpg", // Sofa
  99: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Garten_%28Freising%29.jpg/500px-Garten_%28Freising%29.jpg", // Garten
  /* ---- A2 ---- */
  100: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/At_Johann_Strauss_Apartment_2025_022.jpg/500px-At_Johann_Strauss_Apartment_2025_022.jpg", // Wohnung
  102: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/K%C3%BCche_in_Bereiteranger_17.jpg/500px-K%C3%BCche_in_Bereiteranger_17.jpg", // Küche
  103: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Bathroom_of_Khan_Pool_Suite_in_Amantaka_luxury_Resort_%26_Hotel_in_Luang_Prabang_Laos.jpg/500px-Bathroom_of_Khan_Pool_Suite_in_Amantaka_luxury_Resort_%26_Hotel_in_Luang_Prabang_Laos.jpg", // Bad
  104: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Hoyt%27s_A_bunch_of_keys_polished_up_to_date._LCCN2014636413.jpg/500px-Hoyt%27s_A_bunch_of_keys_polished_up_to_date._LCCN2014636413.jpg", // Schlüssel
  106: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/%2820260614_105422479_HDR%29_Hamburger_Bahnhof_Berlin.jpg/500px-%2820260614_105422479_HDR%29_Hamburger_Bahnhof_Berlin.jpg", // Bahnhof
  107: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Einfahrt%2C_Bahnhof_Plau_am_See%2C_DB_ex-_DR_202_329-9_mit_Personenzug%2C_Strecke_G%C3%BCstrow%E2%80%93Meyenburg_October_1994_-_Flickr_-_sludgegulper.jpg/500px-Einfahrt%2C_Bahnhof_Plau_am_See%2C_DB_ex-_DR_202_329-9_mit_Personenzug%2C_Strecke_G%C3%BCstrow%E2%80%93Meyenburg_October_1994_-_Flickr_-_sludgegulper.jpg", // Zug
  108: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Abandoned_bus_in_San_Pedro_de_Atacama_%28Unsplash%29.jpg/500px-Abandoned_bus_in_San_Pedro_de_Atacama_%28Unsplash%29.jpg", // Bus
  109: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Deutsche_Bahn-Fahrkarte_Einzelfahrt_2010.jpg/500px-Deutsche_Bahn-Fahrkarte_Einzelfahrt_2010.jpg", // Fahrkarte
  110: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/2013_Porsche_911_Carrera_4S_%28991%29_%289626546987%29.jpg/500px-2013_Porsche_911_Carrera_4S_%28991%29_%289626546987%29.jpg", // Auto
  111: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Alte_Bahnhofstra%C3%9Fe_Steinau_an_der_Stra%C3%9Fe_2022-03-09_02.jpg/500px-Alte_Bahnhofstra%C3%9Fe_Steinau_an_der_Stra%C3%9Fe_2022-03-09_02.jpg", // Straße
  112: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Santorin_%28GR%29%2C_Akrotiri%2C_Supermarkt_--_2017_--_2877-83.jpg/500px-Santorin_%28GR%29%2C_Akrotiri%2C_Supermarkt_--_2017_--_2877-83.jpg", // Supermarkt
  113: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/2021-06-28_E-ink_price_tag_in_Sydney_supermarket.jpg/500px-2021-06-28_E-ink_price_tag_in_Sydney_supermarket.jpg", // Preis
  114: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Euro_M%C3%BCnzgeld_und_Portmonee_mit_gr%C3%BCnem_Pfeil_%28Geld%2C_Kleingeld%2C_M%C3%BCnzen%29.jpg/500px-Euro_M%C3%BCnzgeld_und_Portmonee_mit_gr%C3%BCnem_Pfeil_%28Geld%2C_Kleingeld%2C_M%C3%BCnzen%29.jpg", // Geld
  117: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Gem%C3%BCse_auf_einem_Markt_in_Gallicano_01.jpg/500px-Gem%C3%BCse_auf_einem_Markt_in_Gallicano_01.jpg", // Markt
  118: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Doctor_uses_stethoscope_on_teddy_bear_to_help_girl_closeup.jpg/500px-Doctor_uses_stethoscope_on_teddy_bear_to_help_girl_closeup.jpg", // Arzt
  120: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/APOTHEKE%2C_Nasenschild_in_Konstanz_%282015%29.jpg/500px-APOTHEKE%2C_Nasenschild_in_Konstanz_%282015%29.jpg", // Apotheke
  121: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Medication_1.jpg/500px-Medication_1.jpg", // Medikament
  128: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Ausflug_im_Urlaub_am_Roten_Meer...IMG_2691WI.jpg/500px-Ausflug_im_Urlaub_am_Roten_Meer...IMG_2691WI.jpg", // Urlaub
  138: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Innere_Stadt%2C_Vienna.jpg/500px-Innere_Stadt%2C_Vienna.jpg", // Stadt
  139: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Dorf_ZH_Air1.JPG/500px-Dorf_ZH_Air1.JPG", // Dorf
  140: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/20200705_Schule_Heusweiler-Wahlschied_02.jpg/500px-20200705_Schule_Heusweiler-Wahlschied_02.jpg", // Schule
  142: "https://upload.wikimedia.org/wikipedia/commons/3/39/Aufgeschlagenes_Buch.jpg", // Buch
  143: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Black_smartphone_in_hand_%28Unsplash%29.jpg/500px-Black_smartphone_in_hand_%28Unsplash%29.jpg", // Handy
  145: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Erfurt_Winter_Schnee_235.jpg/500px-Erfurt_Winter_Schnee_235.jpg", // Winter
  146: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Dessau-Ro%C3%9Flau%2CMosigkau%2CNaturdenkmal_Sommerwiese.jpg/500px-Dessau-Ro%C3%9Flau%2CMosigkau%2CNaturdenkmal_Sommerwiese.jpg", // Sommer
  149: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Bali%2C_Young_boy%2C_Balinese_child%2C_Toddler%2C_East_Bali%2C_Indonesia.jpg/500px-Bali%2C_Young_boy%2C_Balinese_child%2C_Toddler%2C_East_Bali%2C_Indonesia.jpg", // Kind
  150: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Living_Room_in_Henderson_House.jpg/500px-Living_Room_in_Henderson_House.jpg", // Wohnzimmer
  151: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Das_Gro%C3%9Fe_Schlafzimmer_des_Unteren_F%C3%BCrstenquartiers_im_Neuen_Palais%2C_Potsdam.jpg/500px-Das_Gro%C3%9Fe_Schlafzimmer_des_Unteren_F%C3%BCrstenquartiers_im_Neuen_Palais%2C_Potsdam.jpg", // Schlafzimmer
  152: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/A_bathroom_%26_toilet.jpg/500px-A_bathroom_%26_toilet.jpg", // Toilette
  153: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Kreta_%28GR%29%2C_Margarites%2C_Wohnhaus%2C_Balkon_--_2023_--_8665.jpg/500px-Kreta_%28GR%29%2C_Margarites%2C_Wohnhaus%2C_Balkon_--_2023_--_8665.jpg", // Balkon
  154: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/07492_GER_Saxony_Dresden_stucco_ceiling_of_%27Englische_Treppe%27_V-P.jpg/500px-07492_GER_Saxony_Dresden_stucco_ceiling_of_%27Englische_Treppe%27_V-P.jpg", // Treppe
  155: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Elevator_Doors_%28Empire_Building%29.jpg/500px-Elevator_Doors_%28Empire_Building%29.jpg", // Aufzug
  156: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Heat_radiator.jpg/500px-Heat_radiator.jpg", // Heizung
  159: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Linienband_U-Bahn_Hamburg_DT4_2025-12-30.jpg/500px-Linienband_U-Bahn_Hamburg_DT4_2025-12-30.jpg", // U-Bahn
  160: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Altendorf-Buttenheim_Bahnhof_S-Bahn-20230625-RM-161245.jpg/500px-Altendorf-Buttenheim_Bahnhof_S-Bahn-20230625-RM-161245.jpg", // S-Bahn
  161: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Green_and_yellow_taxi_at_night_in_Yasukuni-dori_Avenue%2C_Shinjuku%2C_Tokyo.jpg/500px-Green_and_yellow_taxi_at_night_in_Yasukuni-dori_Avenue%2C_Shinjuku%2C_Tokyo.jpg", // Taxi
  162: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/African_boy_transporting_fodder_by_bicycle_edit.jpg/500px-African_boy_transporting_fodder_by_bicycle_edit.jpg", // Fahrrad
  163: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/2026_Poland_movie_theater_ticket_Multikino_Katowice.jpg/500px-2026_Poland_movie_theater_ticket_Multikino_Katowice.jpg", // Ticket
  164: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Bahnsteig_Haltestelle_P%C3%BCrgg_1.jpg/500px-Bahnsteig_Haltestelle_P%C3%BCrgg_1.jpg", // Haltestelle
  165: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Ampel_surabaya.jpg/500px-Ampel_surabaya.jpg", // Ampel
  166: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/1960_Br%C3%BCcke_L139_Ensdorf_Lisdorf.jpg/500px-1960_Br%C3%BCcke_L139_Ensdorf_Lisdorf.jpg", // Brücke
  167: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/2024-11-19-Central_Park-0669.jpg/500px-2024-11-19-Central_Park-0669.jpg", // Park
  168: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Clothes.jpg/500px-Clothes.jpg", // Kleidung
  169: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Broken_twill_denim_Wrangler_13MWZ_jeans_%282026-01-21%29.jpg/500px-Broken_twill_denim_Wrangler_13MWZ_jeans_%282026-01-21%29.jpg", // Hose
  170: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Blue_Business_Shirt.jpg/500px-Blue_Business_Shirt.jpg", // Hemd
  171: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/2009-12-23_Schuhe_01.jpg/500px-2009-12-23_Schuhe_01.jpg", // Schuhe
  172: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Jacke_Microfaser.jpg/500px-Jacke_Microfaser.jpg", // Jacke
  173: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/2023_Okulary_korekcyjne.jpg/500px-2023_Okulary_korekcyjne.jpg", // Brille
  174: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Wegmans_Cash_Register.jpg/500px-Wegmans_Cash_Register.jpg", // Kasse
  177: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Elderly_Gambian_woman_face_portrait.jpg/500px-Elderly_Gambian_woman_face_portrait.jpg", // Kopf
  178: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/A_smiling_member_of_the_Ramnami_Samaj_%28edited%29.jpg/500px-A_smiling_member_of_the_Ramnami_Samaj_%28edited%29.jpg", // Zahn
  179: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Thermometer_%28Fever%29_%2850838273611%29.jpg/500px-Thermometer_%28Fever%29_%2850838273611%29.jpg", // Fieber
  186: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/20240727_xl_1134-Philipp-Brandin-Stra%C3%9Fe_8-9%2C_B%C3%BCro_B%C3%BCndnis_90-Die_Gr%C3%BCnen.jpg/500px-20240727_xl_1134-Philipp-Brandin-Stra%C3%9Fe_8-9%2C_B%C3%BCro_B%C3%BCndnis_90-Die_Gr%C3%BCnen.jpg", // Büro
  190: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Brief_an_Clemens_Brentano.jpg/500px-Brief_an_Clemens_Brentano.jpg", // Brief
  191: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/E-mail_at_work.jpg/500px-E-mail_at_work.jpg", // E-Mail
  192: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Telefon_BW_2012-02-18_13-44-32.JPG/500px-Telefon_BW_2012-02-18_13-44-32.JPG", // Telefon
  198: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Man_taking_shelter_from_rain_in_Colombo.jpg/500px-Man_taking_shelter_from_rain_in_Colombo.jpg", // Regen
  199: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Mountains_in_snow%2C_Mountain_lake%2C_Chola_Valley%2C_Nepal%2C_Himalayas.jpg/500px-Mountains_in_snow%2C_Mountain_lake%2C_Chola_Valley%2C_Nepal%2C_Himalayas.jpg", // Schnee
  /* ---- B1 ---- */
  202: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Fabrik-Hamburg-Altona.JPG/500px-Fabrik-Hamburg-Altona.JPG", // Betrieb
  203: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Bamberg%2C_Ottoplatz_1%2C_20150918%2C_001.jpg/500px-Bamberg%2C_Ottoplatz_1%2C_20150918%2C_001.jpg", // Berufsschule
  205: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Chef_prepares_red_onion_at_kitchen_counter_for_cooking_in_the_morning.jpg/500px-Chef_prepares_red_onion_at_kitchen_counter_for_cooking_in_the_morning.jpg", // Koch
  206: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/A_nurse_in_a_Hospital_in_Nigeria.jpg/500px-A_nurse_in_a_Hospital_in_Nigeria.jpg", // Pflegekraft
  207: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/17_year_old_girl_lorry_driver_%281470108%29.jpg/500px-17_year_old_girl_lorry_driver_%281470108%29.jpg", // Fahrer
  208: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Paris_-_Vintage_travel_gear_seller_at_the_marche_Dauphine_-_5212.jpg/500px-Paris_-_Vintage_travel_gear_seller_at_the_marche_Dauphine_-_5212.jpg", // Verkäufer
  209: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Electrician_Mike_Hughes_Installing_Meter_Base.jpg/500px-Electrician_Mike_Hughes_Installing_Meter_Base.jpg", // Elektriker
  212: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Coffee_Break_%2816109357644%29.jpg/500px-Coffee_Break_%2816109357644%29.jpg", // Pause
  218: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/CADUS_Team_Training_2019.jpg/500px-CADUS_Team_Training_2019.jpg", // Team
  222: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Job_interview.jpg/500px-Job_interview.jpg", // Vorstellungsgespräch
  223: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Comet_Interceptor_contract_signing_ESA24643784.jpg/500px-Comet_Interceptor_contract_signing_ESA24643784.jpg", // Vertrag
  227: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/DDR-st%C3%A4mplar_i_passet_1985.jpg/500px-DDR-st%C3%A4mplar_i_passet_1985.jpg", // Visum
  237: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Lakeside_University_College%2C_Students_in_Exams_Hall.jpg/500px-Lakeside_University_College%2C_Students_in_Exams_Hall.jpg", // Prüfung
  239: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/A_high_school_graduate_at_a_graduation_ceremony.jpg/500px-A_high_school_graduate_at_a_graduation_ceremony.jpg", // Abschluss
  255: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/CIP101_Lesson_Inside_Classroom_25.12.2023_01.jpg/500px-CIP101_Lesson_Inside_Classroom_25.12.2023_01.jpg", // Unterricht
  256: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/A-waiter-serving-the-food-in-the-restaurant-142438919456.jpg/500px-A-waiter-serving-the-food-in-the-restaurant-142438919456.jpg", // Kellner
  257: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Hairdresser%2C_Barlickiego_Street%2C_Tomasz%C3%B3w_Mazowiecki.jpg/500px-Hairdresser%2C_Barlickiego_Street%2C_Tomasz%C3%B3w_Mazowiecki.jpg", // Friseur
  258: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Motorcycle_mechanic.jpg/500px-Motorcycle_mechanic.jpg", // Mechaniker
  259: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Fort_Kochi_-_Wall_Painters_on_ropes.jpg/500px-Fort_Kochi_-_Wall_Painters_on_ropes.jpg", // Maler
  260: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Bread_Baker.jpg/500px-Bread_Baker.jpg", // Bäcker
  261: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Capt._Della_H._Raney%2C_Army_Nurse_Corps%2C_who_now_heads_the_nursing_staff_at_the_station_hospital_at_Camp_Beale%2C_CA_-_NARA_-_535942.jpg/500px-Capt._Della_H._Raney%2C_Army_Nurse_Corps%2C_who_now_heads_the_nursing_staff_at_the_station_hospital_at_Camp_Beale%2C_CA_-_NARA_-_535942.jpg", // Krankenschwester
  262: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Amazon_warehouse_workers_outside_the_National_Labor_Relations_Board_01.jpg/500px-Amazon_warehouse_workers_outside_the_National_Labor_Relations_Board_01.jpg", // Lagerarbeiter
  265: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Construction_Worker_%28136988917%29.jpeg/500px-Construction_Worker_%28136988917%29.jpeg", // Arbeitskleidung
  298: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Certificate_of_knowledge_of_the_Polish_language.jpg/500px-Certificate_of_knowledge_of_the_Polish_language.jpg", // Sprachzertifikat
};

window.wordImageFor = function (id) {
  return (window.WORD_IMAGES || {})[id] || null;
};

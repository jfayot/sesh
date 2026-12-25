// Une seule fonction est mise en avant par fiche. Un signe peut en avoir d’autres.
export const families = ['Unilitères', 'Bilitères', 'Trilitères', 'Mots et symboles', 'Déterminatifs', 'Nombres'];
export const signs = [];
function group(family, rows) {
  for (const [id, glyph, name, value, note] of rows) {
    signs.push({ id, glyph, name, value, note, family });
  }
}
group(0, [
  ['G1','𓄿','Vautour','ꜣ','L’aleph égyptien. On le retrouve à la fin de sꜣ, « fils », dans les graphies développées.'],
  ['M17','𓇋','Roseau fleuri','j','Le roseau note j, aussi transcrit ỉ ou i. Il ouvre le nom du dieu Amon, jmn.'],
  ['Z4','𓏭','Deux traits obliques','y','Ils peuvent noter y, comme le double roseau. Ils ont aussi des usages liés au duel.'],
  ['D36','𓂝','Avant-bras','ꜥ','L’ayin, à distinguer du vautour ꜣ. C’est la dernière consonne du nom de Rê, rꜥ.'],
  ['G43','𓅱','Poussin de caille','w','Le poussin peut noter le w d’un pluriel masculin, comme dans nṯrw, « dieux ».'],
  ['D58','𓃀','Pied','b','Le dessin s’arrête au bas de la jambe. Compare b au p du petit siège.'],
  ['Q3','𓊪','Tabouret','p','Le premier signe de pt, « ciel », est ce petit siège carré.'],
  ['I9','𓆑','Vipère à cornes','f','En fin de mot, la vipère peut écrire le pronom =f, « il » ou « son ».'],
  ['G17','𓅓','Chouette','m','La chouette écrit notamment la préposition m, « dans ». Regarde son corps pour trouver le sens de lecture.'],
  ['N35','𓈖','Ondulation de l’eau','n','Une seule ligne ondulée note n. Elle termine rn, « nom ».'],
  ['D21','𓂋','Bouche','r','Elle écrit le r de rn, « nom ». Avec un trait, elle peut aussi désigner la bouche elle-même.'],
  ['O4','𓉔','Abri en roseaux','h','Ce plan ouvert note h simple. Le plan de maison O1 a une autre valeur, pr.'],
  ['V28','𓎛','Mèche torsadée','ḥ','Le point sous le h compte. Ce signe ouvre le mot ḥmt, « femme, épouse ».'],
  ['Aa1','𓐍','Disque strié','ḫ','La valeur ḫ se retrouve dans ḫt, « chose ». L’objet représenté reste discuté.'],
  ['F32','𓄡','Ventre et queue','ẖ','Le trait sous le h distingue ẖ de ḫ. On le trouve dans ẖt, « ventre ».'],
  ['O34','𓊃','Verrou','z','Souvent rendu par s en moyen égyptien. Les anciennes notations z et s se sont rapprochées.'],
  ['S29','𓋴','Étoffe pliée','s','Elle note s, par exemple dans sn, « frère ». En suffixe, =s peut signifier « elle ».'],
  ['N37','𓈙','Bassin','š','Le rectangle représente une étendue d’eau. Le š se lit conventionnellement comme « ch ».'],
  ['N29','𓈎','Pente de colline','q','La pente note q, transcrit aussi ḳ. Compare-la au panier à anse k.'],
  ['V31','𓎡','Panier à anse','k','Le petit appendice distingue k du panier sans anse nb. On le retrouve dans =k, « tu » au masculin.'],
  ['W11','𓎼','Support de jarre','g','Le support seul note g, comme au début de gmj, « trouver ».'],
  ['X1','𓏏','Pain en demi-cercle','t','Ce petit pain note t. Il marque souvent le féminin des noms, comme snt, « sœur ».'],
  ['V13','𓍿','Entrave','ṯ','Le trait sous le t distingue ṯ du t ordinaire. Observe la corde repliée.'],
  ['D46','𓂧','Main','d','Regarde les doigts. La main note d, à distinguer de l’avant-bras ꜥ.'],
  ['I10','𓆓','Cobra dressé','ḏ','Le cobra écrit ḏ. Associé à la main d, il donne ḏd, « dire ».']
]);
group(1, [
  ['O1','𓉐','Plan de maison','pr','Avec le trait Z1, il désigne une maison. On le rencontre aussi dans le verbe prj, « sortir ».'],
  ['V30','𓎟','Corbeille','nb','Sans anse, elle peut écrire nb, « maître », ou l’adjectif « tout ». La place du signe aide à choisir.'],
  ['Y5','𓏠','Plateau de jeu','mn','Les pions sur le plateau écrivent mn. La ligne d’eau dans 𓏠𓈖 rappelle le n final.'],
  ['G39','𓅭','Canard pilet','sꜣ','Dans le titre sꜣ Rꜥ, cet oiseau désigne le fils. Le signe s’oppose au poussin w.'],
  ['D4','𓁹','Œil','jr','L’œil peut noter les deux consonnes du verbe jrj, « faire ». Sa valeur dépend du mot.'],
  ['D2','𓁷','Visage','ḥr','Le visage peut représenter le mot « visage » ou écrire la préposition ḥr, « sur ».'],
  ['D28','𓂓','Deux bras levés','kꜣ','Le ka est une composante de la personne. On rencontre kꜣ dans les formules d’offrande.'],
  ['G36','𓅨','Hirondelle','wr','Cet oiseau peut écrire wr, « grand ». Sa longue queue le distingue du canard.'],
  ['E34','𓃹','Lièvre','wn','On le rencontre dans le verbe wn, « ouvrir ». Le n est souvent rappelé par une ligne d’eau.'],
  ['I6','𓆎','Peau de crocodile','km','Le signe km entre dans le nom égyptien de l’Égypte, Kmt.'],
  ['O29','𓉻','Colonne en bois','ꜥꜣ','Elle peut écrire ꜥꜣ, « grand ». Dans pr-ꜥꜣ, « grande maison », on reconnaît l’origine du mot pharaon.'],
  ['Y3','𓏞','Matériel de scribe','sš','Palette, étui et godet évoquent l’écriture. Ce groupe sert à écrire sš, « scribe ».']
]);
group(2, [
  ['F35','𓄤','Cœur et trachée','nfr','Trois consonnes en un signe. L’adjectif nfr signifie « beau » ou « bon ».'],
  ['S34','𓋹','Croix ânkh','ꜥnḫ','Ce signe peut écrire « vivre » ou « vie ». Le n et le ḫ peuvent être répétés en complément.'],
  ['L1','𓆣','Scarabée','ḫpr','Il note le verbe « devenir, advenir ». Cherche ce signe dans le nom de couronnement de Toutânkhamon.'],
  ['R4','𓊵','Pain sur une natte','ḥtp','Selon le contexte, ḥtp évoque une offrande ou le fait d’être satisfait, en paix.'],
  ['R8','𓊹','Étendard divin','nṯr','L’étendard écrit « dieu ». Un t donne la forme féminine nṯrt, « déesse ».'],
  ['F21','𓄔','Oreille de bovin','sḏm','Elle sert à écrire le verbe « entendre, écouter ». La chouette peut en rappeler le m final.'],
  ['S40','𓌀','Sceptre ouas','wꜣs','Le sceptre représente la puissance. Il accompagne souvent les signes de vie et de stabilité.'],
  ['S38','𓋾','Sceptre recourbé','ḥqꜣ','La crosse est un insigne du pouvoir. Elle peut écrire « souverain » ou « gouverner ».']
]);
group(3, [
  ['C10','𓁦','Maât assise','Mꜣꜥt','La plume permet de reconnaître la déesse Maât. Cherche-la dans le cartouche de Maâtkarê, le nom de couronnement d’Hatchepsout.'],
  ['S12','𓋞','Collier de perles','nbw','Le large collier désigne l’or. Sous le cartouche de Thoutmosis III, on distingue ses pendants.'],
  ['N5','𓇳','Disque solaire','rꜥ','Le disque au point central désigne le soleil ou le dieu Rê. Il peut aussi classer les mots du temps.'],
  ['G5','𓅃','Faucon','Ḥr','Le faucon peut représenter le dieu Horus. L’orientation de son bec est un bon indice de lecture.'],
  ['N1','𓇯','Voûte céleste','pt','Le ciel peut être écrit avec ce signe seul ou avec p et t, suivis du ciel comme déterminatif.'],
  ['N16','𓇾','Terre','tꜣ','Deux signes de terre peuvent désigner les Deux Terres, la Haute et la Basse-Égypte.'],
  ['N35a','𓈗','Trois lignes d’eau','mw','Les ondulations superposées désignent l’eau. Ne les lis pas comme trois n successifs.'],
  ['M23','𓇓','Jonc de Haute-Égypte','nsw','Le jonc est un élément distinctif de la graphie du mot « roi », souvent accompagné du pain X1.'],
  ['X8','𓏙','Pain conique','dj','Dans la formule d’offrande, ce signe écrit une forme du verbe « donner ».'],
  ['Q1','𓊨','Trône','st','Le siège peut écrire st, « place ». Associé à l’œil, il intervient dans le nom d’Osiris.'],
  ['W22','𓏊','Jarre de bière','ḥnqt','Dans une liste de produits, elle peut désigner la bière. Elle accompagne fréquemment le pain.'],
  ['X2','𓏐','Pain haut','t','Dans les listes d’offrandes, repère le pain à côté de la jarre de bière.'],
  ['R11','𓊽','Pilier djed','ḏd','Symbole de stabilité, le pilier est lié au dieu Osiris. Distingue-le de ḏd, « dire », écrit avec le cobra et la main.'],
  ['D10','𓂀','Œil oudjat','wḏꜣt','L’œil intact, associé à Horus, est aussi une amulette protectrice. Ne le confonds pas avec D4.'],
  ['N14','𓇼','Étoile','sbꜣ','Cette étoile à cinq branches peut représenter le mot « étoile ». Elle intervient aussi dans des désignations du temps.'],
  ['P8','𓊤','Rame','ḫrw','Dans prt-ḫrw, ce signe écrit le mot « voix ». Le dessin représente une rame.']
]);
group(4, [
  ['A1','𓀀','Homme assis','Homme','Ce signe peut classer un nom ou un métier masculin. Il peut aussi servir de pronom de première personne.'],
  ['B1','𓁐','Femme assise','Femme','Après snt, « sœur », la figure féminine précise de qui il s’agit. Elle reste muette dans cet emploi.'],
  ['A2','𓀁','Main à la bouche','Acte de bouche','Indice pour des mots liés à la parole, à la pensée ou à l’alimentation.'],
  ['A40','𓀭','Dieu assis','Divinité','Après un nom divin, la figure barbue précise que le nom désigne un dieu.'],
  ['D54','𓂻','Jambes en marche','Mouvement','À la fin d’un verbe comme prj, « sortir », elles signalent un déplacement.'],
  ['O49','𓊖','Localité','Lieu habité','Le cercle traversé de rues classe des villes ou des territoires comme Kmt, « Égypte ».'],
  ['Y1','𓏛','Rouleau de papyrus','Écrit ou notion abstraite','Un rouleau lié peut indiquer un texte ou une notion qui ne se dessine pas aisément.'],
  ['Z1','𓏤','Trait vertical','Emploi comme mot','Ce trait peut signaler que le signe voisin représente le mot illustré. C’est une marque graphique, à distinguer des classificateurs de sens.'],
  ['Z2','𓏥','Trois traits','Pluriel','Cette marque graphique indique souvent un pluriel. Sa valeur ne se réduit pas au nombre trois.']
]);
group(5, [
  ['Z15','𓏺','Unité','1','Additionne les traits verticaux pour compter les unités.'],
  ['V20','𓎆','Entrave à bétail','10','Chaque arche vaut une dizaine. Deux arches et trois traits donnent vingt-trois.'],
  ['V1','𓍢','Corde enroulée','100','Le rouleau de corde compte pour cent. On répète le signe pour additionner les centaines.'],
  ['M12','𓆼','Fleur de lotus','1 000','Le lotus note un millier dans une série de nombres.'],
  ['D50','𓂭','Doigt','10 000','Le doigt pointé représente dix milliers.'],
  ['I8','𓆐','Têtard','100 000','Le têtard est un signe numérique des très grandes quantités.'],
  ['C11','𓁨','Génie Heh','1 000 000','Le personnage aux bras levés peut désigner un million ou une multitude.']
]);
export const byCode = Object.fromEntries(signs.map(s => [s.id, s]));
export const byGlyph = Object.fromEntries(signs.map(s => [s.glyph, s]));


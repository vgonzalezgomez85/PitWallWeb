# Manuel d'interprétation des vues Live / Statistiques

Guide destiné aux pilotes. Sans jargon. L'idée est simple : **ce que chaque chiffre te dit et comment l'utiliser pour aller plus vite et plus régulièrement.**

Dans PitWall, tu cours par **voies** (C1, C2, C3…) et tu **tournes de voie de manche en manche**. C'est pourquoi il y a deux façons de regarder ta course : **ce qui se passe MAINTENANT dans cette manche** et **où tu vas finir À LA FIN** quand tu additionnes toutes tes manches. Ce manuel t'apprend à lire les deux.

---

## 1. L'écran en direct

![img: 20-live-timing.png]

C'est l'écran de la manche en cours. Ce que tu vois en temps réel, tour par tour.

**Horloges par circuit (C1, C2, C3…).** Si la course utilise plusieurs circuits en même temps, tu as en haut une horloge pour chacun. Chaque horloge marque le temps de cette manche sur ce circuit. Quand l'horloge arrive à zéro, cette manche se termine et vous tournez tous de voie.

**Cartes de voie.** Une carte pour chaque voiture en piste, pensée pour se lire de loin : le **dernier tour** s'affiche en grand avec le **total** à côté et, en dessous, le meilleur tour, la moyenne, le Gap V et les tours de la manche. Les chiffres s'adaptent tout seuls à la taille de la carte. Ce que tu lis sur chacune :

- **TOTAL** — tours cumulés jusqu'à présent dans la manche.
- **DERNIER** — ton dernier tour complet. C'est ta référence immédiate : tu progresses ou tu chutes ?
- **MOYENNE** — ton rythme moyen dans la manche (moyenne simple de tes tours, sans compter le **passage de départ** ; ton premier tour complet, lui, **compte**). C'est ce qui commande vraiment pour gagner en endurance : pas le meilleur tour isolé, mais le rythme soutenu.
- **MEILLEUR** — ton meilleur tour valide de la manche.

**Couleurs et avis de la carte.**
- **Violet avec « RÉCORD CARRERA »** (record de la course) — ce dernier tour est le meilleur tour de toute la course.
- **Bleu avec « BOXES »** (stand) — ce tour comprenait un arrêt au stand ; ça ne veut pas dire que tu es lent.
- **Pilote au volant** avec une **barre** du temps qu'il a conduit dans la course face au maximum par pilote : **ambre** à partir de 85 %, **rouge** s'il le dépasse. **« SIN PILOTO »** (sans pilote) = cette voie n'a pas pointé et la manche est en cours.
- **Avis** : sorties, arrêts au stand (**« PIT 2 »**) et trains de pneus utilisés sur le total (**« 4/12 »**). Un arrêt ou un changement de pneus qui vient d'avoir lieu est mis en avant quelques secondes.
- **Repos** : qui ne court pas cette manche affiche sa position, son équipe, ses tours et **« DESCANSO x/y »** (repos).

**Bannière du meilleur tour.** Quand quelqu'un signe le tour le plus rapide du moment, un avis mis en avant apparaît. Si c'est le tien, tant mieux. Si c'est celui d'un rival, c'est la référence à battre.

### Les deux vues du direct (bouton « Vue »)

Avec le bouton *Vue (« Vista »)*, tu choisis comment les voies s'affichent. Il y a deux modes :

**Lignes horizontales** — une ligne par voie, très confortable à lire. Quand les équipes ne tiennent pas sur une colonne, la vue se répartit sur **deux colonnes**, chacune avec son en-tête, pour les voir toutes à la fois (jusqu'à 40 sur un écran 1080p). Dans les courses avec contrôle des pilotes, le pilote s'affiche sous l'équipe.

![img: 31-vista-1.png]

**Cartes détaillées** — une carte par voie avec tout ce qui est décrit plus haut : dernier tour en grand, total, meilleur, moyenne, Gap V, pilote et avis. Avec le **classement estimé à côté** ouvert, les cartes retirent meilleur, moyenne et Gap V (ils sont déjà dans le classement) et gardent les tours de la manche sous le total.

![img: 31-vista-3.png]

L'ancienne *Grille compacte* n'existe plus : si tu l'avais choisie (ou si tu ouvres un lien avec `?view=2`), ce sont les cartes qui s'ouvrent. L'ordre des cartes et des lignes —par **classement estimé** ou par **tours réels**— se choisit dans **Réglages → Préférences → Ordre du direct** ; avec les tours réels, le Gap V n'est pas affiché.

---

## 2. Live-stats : les onglets

Live-stats est la vue de statistiques. Elle a cinq onglets et chacun répond à une question différente. Si tu ne sais pas ce qu'est une donnée, passe la souris sur son nom (ou touche-le sur ton mobile) : celles qui ont un **soulignement en pointillés** affichent une courte explication.

**Manche actuelle.**

![img: 21-livestats-manga.png]

Le classement de **cette** manche, avec le détail de chaque pilote : **T** (tours), **MEILLEUR**, **MOYENNE**, **Δ** (delta, ta marge), **SORTIES** et **PERDU** (temps perdu en sorties). Regarde-le pour savoir où tu en es MAINTENANT, avec qui tu partages ta voie et qui domine ta manche.

**Classement projeté.**

![img: 22-livestats-proyectada.png]

La position estimée **à la fin de la course**, quand vous aurez tous complété toutes vos manches. C'est celle qui importe vraiment pour savoir si tu es en train de gagner. Regarde-le pour connaître ta position RÉELLE au général, pas seulement dans la manche que tu es en train de courir.

**Comparatif par voie.**

![img: 23-livestats-carril.png]

Le rendement de chaque voie. Certaines voies sont plus rapides que d'autres. Ici tu vois les différences entre C1, C2, C3… Regarde-le pour savoir si ta voie actuelle t'aide ou te pénalise, et quelles voies il te reste à rouler.

**Écart par manche.**

Les tours de retard de chaque équipe ou pilote sur le leader **à la fin de chaque manche**, en graphique (une ligne par participant, le leader à 0 en haut) et en **grille** (lignes = participants, colonnes = manches). C'est la même chose que « Écart au leader » et « Écart (grille) » dans Résultats, mais pendant la course. Seules les manches **terminées** comptent, et la vue se met à jour à la fin de chacune. Dans la grille, tu choisis si l'écart est **au leader** ou **à celui de devant**, et tu peux cocher de 2 à 4 participants pour voir l'écart entre eux seulement. Regarde-le pour savoir *dans quelle manche* tu as gagné ou perdu du terrain. Le graphique et la grille ont le sélecteur **Repos**, comme dans Résultats : **sans repos**, on compare à nombre égal de manches courues et celui qui se repose ne plonge pas.

**Dispersion par voie.**

Tous les tours de la course, y compris ceux de la manche en cours, chacun sous forme de **point** dans la colonne de sa voie : plus il est haut, plus il est lent. La **barre blanche** est la **médiane** des tours propres de cette voie ; sous le graphique s'affichent celle de chaque voie et son nombre de tours. Un nuage **bas** = une voie rapide ; un nuage **serré** = une voie régulière ; les points isolés en haut sont des tours à problème. Si tu choisis ton équipe ou ton pilote, tes tours sont en couleur et ceux des autres en gris : tu vois dans quelle voie tu fais mieux que les autres et dans laquelle moins bien. Avec **« Avec sorties et arrêts aux stands »**, ces tours s'ajoutent (▲ sortie, ◆ arrêt). Dans les courses très longues, un **échantillon** des tours est dessiné (le graphique le signale) ; les sorties, les arrêts et les médianes utilisent toujours tous les tours.

**Comparer avec** : avec ton équipe ou pilote choisi, ajoute jusqu'à 3 rivaux. Chacun apparaît dans sa couleur et dans sa bande à l'intérieur de chaque voie, avec sa barre de médiane, et un tableau en dessous donne la médiane de chacun par voie, ses tours et l'écart avec le premier (en vert s'il est plus rapide, en rouge s'il est plus lent). Avec **Voie** tu n'en vois qu'une, en plus grand. Et si la course fait repasser par les voies (une endurance avec plusieurs tours de rotation), **« Passages séparés »** découpe chaque voie en 1er passage, 2e… et le tableau indique dans quelle manche a eu lieu chacun : tu vois si la voie ou la voiture se sont améliorées ou dégradées au fil de la course. Avec tous les passages ensemble, on peut obtenir un double nuage trompeur.

**Règle rapide :** *Manche actuelle* = la photo de l'instant. *Projeté* = comment tu finis. *Voie* = pourquoi ton rythme change de manche en manche. *Écart par manche* = où le terrain s'est gagné ou perdu. *Dispersion* = quelle voie est la plus rapide et la plus régulière.

---

## 3. Ton panneau (Mon panneau)

![img: 21b-livestats-mipanel.png]

Choisis ton pilote et tu auras ton propre panneau avec des cartes. Une par une :

**POSITION.** Attention à celle-ci : c'est ta position **PROJETÉE de course**, pas celle de la manche. Elle te dit où tu vas finir si le rythme se maintient. Si dans ta manche tu es 4e mais que ton panneau dit P1, c'est qu'en additionnant toutes les manches tu es premier. Fie-toi à celle-ci.

**TOURS MANCHE.** Combien de tours tu as effectués dans la manche actuelle.

**MEILLEUR.** Ton meilleur tour valide. « Valide » signifie qu'**il ne compte pas** :
- le **passage de départ** (de la grille à la ligne, en partant à l'arrêt : c'est un demi-tracé, pas un tour),
- ni un **passage partiel** (un tour qui est en réalité un demi-tour mal compté),
- ni des temps **en dessous du minimum** de la course (passages fantômes impossibles).

Attention à ceci : **ton premier tour complet, lui, compte** — c'est du rythme réel et il peut parfaitement être ton meilleur tour. La seule chose écartée est ce premier passage à l'arrêt. Ainsi, ton MEILLEUR est un vrai tour réel, jamais un chiffre offert ni un bon tour qui se perd.

**MOYENNE.** Ton rythme moyen. Moyenne simple de tes tours de course (inclut sorties et pit-stops ; n'exclut que le **passage de départ**). C'est exactement le même critère qu'utilise TicTac, à la milliseconde près. C'est le chiffre que la projection utilise pour estimer où tu finis. **Baisse ta moyenne et tu montes au général.**

**Δ (moyenne-meilleur).** C'est ta **moyenne propre moins ton meilleur tour**. Autrement dit : combien de marge il te reste. Un Δ petit = tu roules presque toujours à fond, très peu à gratter. Un Δ grand = tu as du rythme mais tu le perds sur beaucoup de tours : c'est là qu'est ton or, dans le fait d'être plus constant. La « moyenne propre » ici ne compte ni sorties ni pits, seulement ton roulage normal.

**SORTIES / PIT-STOPS.** Combien de fois tu es sorti et combien d'arrêts tu as faits. Chaque sortie te coûte du temps et des positions. PitWall compte les sorties avec la même règle que les « tours lents » de TicTac : est une **sortie** tout tour qui dure **plus que ton tour le plus rapide sur cette voie pendant la manche + 1,5 s** (le premier tour compris). S'il dure en plus le double de ta moyenne propre ou davantage, c'est un **arrêt aux stands (🔧)**. Les **tours de drapeau** (chronométrés ou rétablis) et les tours que PitWall rétablit après une **coupure de connexion** ne comptent jamais comme sortie.

**En direct, la marque est provisoire.** Ton meilleur tour baisse au fil de la manche, et la limite avec lui. Exemple : à la minute 1 ton meilleur est 10,20 s → limite 11,70 s, donc un tour de 11,50 s n'est **pas** une sortie. À la minute 6 tu fais 9,80 s → la limite descend à 11,30 s et ce tour de 11,50 s **compte désormais comme sortie**. C'est pourquoi le compteur de sorties peut monter alors que tu roules bien. À la fin de la manche, tout est revu avec le meilleur tour définitif. Cette règle ne change ni la virgule ni le départage, et les courses disputées avant la v1.38.0 gardent leurs sorties telles qu'elles ont été comptées.

**Temps perdu en sorties.** Ce que ces sorties t'ont coûté, en secondes. Mets-le en contexte : parfois une seule sortie vaut plus de positions que des dixièmes de rythme sur toute la manche. Ici tu le vois clairement.

---

## 4. PitWall Lap : ta course sur le mobile

![img: 45-lap-access.png]

**PitWall Lap** est le site web que tu ouvres sur le **mobile depuis ton stand** pour suivre ta course en direct, sans rien installer. C'est uniquement pour les **courses d'endurance (par équipes)**. C'est en lecture seule : tu consultes ton timing, tu ne contrôles pas la course.

**Comment tu entres.** L'organisation te donne l'adresse (quelque chose comme `http://<IP-du-serveur>:3000/lap/<course>`) et un **PIN à 4 chiffres** de ton équipe. Tu ouvres l'adresse, tu choisis ton **équipe** dans la liste, tu saisis le **PIN** et tu appuies sur *Entrer (« Entrar »)*. Avec *Changer d'équipe (« Cambiar equipo »)*, tu peux sortir et entrer avec une autre.

> L'organisation peut avoir **désactivé le PIN** pour cet événement : dans ce cas, il n'y a pas de champ PIN et tu entres juste en choisissant ton équipe dans la liste.

![img: 48-lap-team-panel.png]

**Ton panneau.** En haut, ta **position** en grand : c'est la **projetée** (où tu vas finir en additionnant toutes les manches), la même que celle que tu vois dans le direct et au général — pas celle de la manche isolée. En dessous, ta distance au leader (*« à N tours »*, *« à égalité »* ou *« 🏁 Leader de la course »*). La ligne d'état te dit en direct **dans quelle manche et voie tu es et combien il reste** (ou *« En repos »* / *« En attente de la prochaine manche »* / *« Course terminée »*). Et les cartes :

- **Dernier tour** — ton dernier tour (clignote à la mise à jour).
- **Meilleur tour** — ton meilleur tour valide.
- **Tours** — total cumulé de toute la course.
- **Moyenne course** — ton rythme moyen cumulé (celui qu'utilise la projection).
- **Pit stops** — arrêts effectués.
- **Écart au leader** — à combien de tours du premier.

S'il y a une projection active, apparaît **Estimation à la fin** avec ta **position estimée** et tes **tours projetés**.

**Suivi des rivaux.** Plus bas, la section **« Seguimiento · mangas terminadas »** (Suivi · manches terminées) compare ton rythme avec celui des équipes que tu veux surveiller. Il y a une carte pour ton équipe (mise en évidence, avec l'étiquette **Tú** — « Toi ») et une pour chaque rival suivi, **jusqu'à 5**. Chaque carte est un tableau **par voie** avec une ligne **Total** :

- **Vueltas** (Tours) — tous les tours valides sur cette voie (y compris le premier de chaque manche).
- **Rápida** (Meilleur) — le meilleur tour sur cette voie, sans compter le premier tour ni les sorties.
- **Media** (Moyenne) — le rythme moyen en comptant les tours de sortie (sans le premier tour).
- **Limpia** (Propre) — le rythme moyen sans sorties ni premier tour : ton rythme « pur » sur cette voie.

Seules les **manches terminées** comptent : la manche en cours n'entre pas tant qu'elle n'est pas close, puis le tableau se met à jour tout seul. Pour choisir tes rivaux, ouvre **« Elegir equipos a seguir (hasta 5) »** (Choisir les équipes à suivre, jusqu'à 5), coche les cases et appuie sur **Guardar** (Enregistrer). La liste appartient **à l'équipe, pas au mobile** : tous les mobiles de ton stand voient les mêmes rivaux et, si quelqu'un la modifie, les autres se mettent à jour automatiquement.

> Les critères sont les mêmes que ceux de la matrice par voie des statistiques en direct : les chiffres concordent entre les deux écrans.

**La voix (annonceur de tours).** Avec le bouton *🔊 Voix (« 🔊 Voz »)*, tu actives l'annonceur (il démarre **éteint** : il faut toucher l'écran une fois pour que le mobile laisse le son passer). Il t'annonce le **temps de chaque tour**, et signale les **changements de position**, la **mi-manche**, la **dernière minute**, les **30 dernières secondes** et la **fin de manche**. Dans *⚙️ Réglages de voix (« ⚙️ Ajustes de voz »)*, tu actives/désactives chaque avis et, dans le bloc avancé, qu'il annonce toutes les X minutes ta **moyenne de voie**, les **écarts avec les rivaux** ou la **moyenne pour monter** d'une position.

**Écran toujours actif.** Tant que le panneau est ouvert, l'écran **ne s'éteint pas** ; au bout de **30 secondes sans le toucher, il s'assombrit** (pour ne pas user la batterie ni déranger), mais **la voix continue d'annoncer**. Touche l'écran pour l'éclairer à nouveau.

> Conseil : entre avec le PIN, active la **Voix**, laisse le mobile au stand et écoute. C'est la façon de rester informé sans quitter la piste des yeux.

**Appli native (alternative).** Si l'équipe préfère installer une appli plutôt que d'utiliser la web, il existe aussi l'**appli native PitWall Lap** (iOS/Android) : même chronométrage et même voix, mais sans PIN — elle découvre le serveur toute seule sur le réseau local — avec en plus des extras comme la **stratégie pneus en direct**, **Pole**, **Historique** et **Entraînement**. C'est détaillé dans le *Manuel d'utilisation*, section *PitWall Lap*.

> **Tu peux déjà entrer depuis la pole elle-même**, pas besoin d'attendre qu'elle se termine et que les voies soient réparties : dès que la course est confirmée, ton équipe existe déjà (avec son PIN) et ton panneau te dit si c'est ton tour maintenant, avec un chronomètre en direct de ta tentative et la voix qui annonce chaque tour. À la fin de la pole, le panneau passe automatiquement à l'affichage de ton résultat (position et temps) — voir *Pole en direct*.

## 5. Pole en direct

![img: 46-pole-results.png]

Si la course a une **pole** (le tour qualificatif qui décide de l'ordre de départ), tu peux la suivre en direct même si tu ne l'organises pas.

- Depuis la **page d'accueil invité**, tant qu'une pole est en cours apparaît une **carte** qui mène directement à son tableau.
- On y accède aussi depuis **Live-stats**.

C'est une vue en **lecture seule** : il n'y a pas de boutons pour démarrer, arrêter ou passer au pilote suivant, seulement ce qui est en train de se passer : **qui est en piste en ce moment**, l'**ordre de départ** qu'il reste à courir et le **classement provisoire** (du plus rapide au plus lent) au fur et à mesure que les temps sont enregistrés. Elle se met à jour toute seule, sans recharger. En plus, elle **annonce les temps** à voix haute, dans la langue de la page : « Nouvelle pole » si quelqu'un la bat, « Meilleur tour » si le pilote en piste améliore le sien et, sinon, seulement le temps. Si tu ne veux pas l'entendre, désactive **Annoncer les temps** (« Cantar tiempos ») dans la barre du haut : cela ne concerne que ton appareil.

> Si ton équipe participe à la course d'endurance qui suit la pole, dès que la course est confirmée tu as déjà ton **panneau PitWall Lap** actif — tu peux y suivre ta propre tentative de pole, voix comprise (voir *PitWall Lap : ta course sur le mobile*).

## 6. Consistance

![img: 26-livestats-cons-con.png]

La carte la plus importante pour progresser. **La consistance mesure ta régularité tour par tour** : si tu fais toujours le même temps ou si tu fais des écarts.

**Ce qu'est le %.** C'est le **pourcentage de tes tours propres qui tombent dans les ±1,5 % de ton temps typique de cette manche**. Si, dans une manche, ton temps typique (la médiane) est de 10,00 s, la bande va de 9,85 s à 10,15 s : chaque tour à l'intérieur compte comme propre en rythme. 85 % signifie que 17 tours sur 20 ont été à ton rythme ; 100 %, c'est rouler tous les tours collés à lui. Le calcul se fait **manche par manche** —changer de voiture ou de voie entre les manches ne compte pas comme une inconstance, chaque manche est mesurée contre son propre rythme— et le chiffre final porte sur tous les tours de la course : là où tu as le plus roulé, ça pèse le plus. C'est robuste par construction : un tour fou ne tombe pas dans la bande et ne te casse pas la médiane.

**Le ±ÉT en secondes (plus utile que le %).** À côté du %, tu verras quelque chose comme *±0,13 s*. Ce sont les secondes que tu oscilles, en plus ou en moins, par rapport à ton rythme de cette manche, mesurées de façon à ce qu'**un mauvais tour isolé ne les gonfle pas** (avec un tour de trafic, le ±ÉT habituel explose ; celui-ci non). Regarde-le autant que le % : un ±0,13 s te dit directement à quel point tu roules serré et discrimine mieux entre deux pilotes avec un % semblable. **Objectif : réduire ton ±ÉT.**

**Niveaux de couleur.** Le système te classe selon le % de tours dans ta bande :

- **Excellent** — 90 % ou plus. Rouler comme une horloge.
- **Bonne** — 75 % ou plus. Solide.
- **Irrégulière** — 60 % ou plus. Tu fais des écarts, il y a du temps à gagner en étant plus fin.
- **Erratique** — en dessous de 60 %. Beaucoup d'instabilité ; concentre-toi sur des tours propres jusqu'au bout avant d'attaquer.

**Quels tours comptent.** Seulement les tours propres, et à partir du **deuxième tour** : on écarte le passage de départ, les sorties, les pit-stops, les tours fantômes et les tours de remplacement automatiques. Une manche avec moins de 3 tours valides ne compte pas pour le chiffre.

**Deux nuances à connaître.** Les tours très lents ne tombent pas dans la bande, donc ils **font baisser ton %** même s'ils ne déplacent pas ta médiane — exactement ce que tu cherches : ils montrent combien de fois tu as vraiment roulé à ton rythme. Et sur les pistes très courtes, les % tendent à sortir un peu plus bas que sur les longues : compare-toi surtout dans ta même course et ta même piste.

**Minimum de tours.** Il faut au moins **3 tours valides** (qui, en retirant le passage de départ, correspondent à environ 4 passages sur la ligne) pour que le chiffre apparaisse ; avant, tu verras un tiret (—).

---

## 7. Les graphiques

Chaque graphique a trois modes. Ils changent selon ce que tu veux voir.

**Temps par tour.** Le classique : chaque point est un tour et son temps. Tu lis la forme de ta course. Baisses-tu en t'échauffant ? Chutes-tu à la fin à cause de la voiture ou de toi ? Un pic isolé (une sortie) ou une tendance ? Il sert à voir où tu gagnes et où tu perds au fil du relais.

**Par rapport à la moyenne.**

![img: 24-livestats-chart-media.png]

Ici, chaque tour est dessiné comme différence par rapport à ta moyenne : au-dessus = tour plus lent, en dessous = plus rapide. C'est la meilleure vue de la **consistance** : plus ta ligne est plate et collée au zéro, plus tu es régulier. Les pics vers le haut sont tes mauvais tours. Objectif visuel : aplatir la ligne.

**Écart de tours.**

![img: 25-livestats-chart-gaplaps.png]

Ta distance au leader au fil du temps (axe X = minutes de la manche ; axe Y = écart au leader que tu choisis). Monte = tu perds du terrain ; baisse = tu recolles. Il sert à voir À QUEL MOMENT de la manche tu as gagné ou perdu la course, et si l'écart est stable ou t'échappe.

---

## 8. Projection et écarts

![img: 22-livestats-proyectada.png]

**Position projetée vs position de manche.** Ce sont des choses différentes et les deux importent :

- **De manche** — où tu en es dans la manche que tu cours maintenant. Utile pour ton duel direct en piste.
- **Projetée** — où tu vas finir la course en additionnant toutes les manches. C'est ta position RÉELLE au général. La projection estime tes tours totaux en divisant le temps total de course par ta moyenne. **Baisser ta moyenne = meilleure projection.**

Important : la position projetée est **la même partout** (carte du direct, Classement Général et panneau Lap). Si tu vois P2 à un endroit, tu vois P2 partout. Il n'y a pas deux vérités.

**L'estimation provisoire (l'astérisque \*).** Si tu vois un **astérisque orange** à côté d'une estimation, c'est que ce chiffre **n'est pas encore stabilisé** : cette équipe en est à sa **première manche** et n'a pas dépassé les **60 %** de celle-ci, donc PitWall n'a pas encore de référence solide de son rythme depuis le départ. Le chiffre peut encore bouger. Dès que la manche franchit ce point, l'astérisque disparaît et la référence est figée. Tu le verras dans le **classement Le Mans** et dans les **statistiques en direct** ; en passant la souris dessus, l'explication apparaît.

**La distance intègre la virgule (et se dit aussi en secondes).** L'écart au leader n'est **pas** arrondi à des tours entiers : il inclut la **virgule**, la fraction de tour que tu as déjà parcourue. C'est pourquoi l'étiquette ne dit plus *« +3 vlts. »* mais quelque chose comme **« a 2,8 v (35,5\") »** — à 2,8 tours, soit 35,5 secondes :

- **2,8 v** est la distance réelle en tours, décimale comprise.
- **35,5"** est ce qu'il t'en coûterait de la rattraper **à ton propre rythme** (ces 2,8 tours × ta moyenne). C'est le même chiffre qu'annonce TicTac.

D'où vient la virgule : **manche en cours**, c'est la virgule **vivante** —ce que tu as parcouru depuis ton dernier passage sur la ligne—, donc la distance bouge avec toi à l'intérieur du tour ; **manche terminée, ou si tu es au repos**, c'est la virgule que tu avais **à la chute du drapeau**. Avant cela, dès le drapeau on perdait toute trace de qui était le plus avancé en piste, et deux voitures séparées de 2,8 tours semblaient identiques à deux voitures séparées de 3,0.

**Types d'écart.**

- **Écart au leader** — à combien tu es du premier.
- **Écart en tours** — la distance exprimée en tours, **avec sa virgule** (« je suis à 2,8 tours », pas « à 3 »).
- **Écart en secondes** — cette même distance traduite en temps avec **ta** moyenne. C'est ce qu'il faut reprendre.
- **Écart par minute** — comment la distance évolue avec le temps, pour voir si tu recolles ou si tu décroches.

Quand deux pilotes ont le même nombre de tours, c'est d'abord **qui a passé la ligne en premier** qui décide : si vous avez terminé dans la **même manche** et que l'instant du passage est connu, celui qui est passé le premier sur la ligne passe devant. L'exception : si l'un des deux a la **virgule corrigée à la main** (voir *Virgule*), c'est cette virgule qui l'emporte, car l'instant du passage est justement la donnée qui trompe quand une voiture s'est arrêtée. Sinon (manches différentes ou courses anciennes sans cette donnée), c'est la **virgule** qui départage : la fraction de tour que tu avais faite juste au moment où le drapeau est tombé. Rouler à fond jusqu'au bout peut te donner cette fraction en plus qui te fait gagner une position. Et si vous êtes aussi à égalité sur la virgule, c'est le **temps total** cumulé qui tranche.

## 9. La vue Résultats (après la course)

Quand la course se termine, **Résultats** est l'endroit où l'on analyse tout tranquillement. Elle a plusieurs **onglets** ; chacun répond à une question différente. En haut, tu vois toujours le **meilleur tour de la course** (qui et sur quelle voie). Comme en direct, passe la souris sur (ou touche) le nom de toute donnée soulignée en pointillés pour voir ce qu'elle signifie.

### Résultats (la grille par voie)

![img: st-comparativa.png]

C'est le tableau principal. Une ligne par participant et, pour **chaque voie** par laquelle il est passé, cinq données empilées :
- **Rapide** — ton meilleur tour sur cette voie. Le point bleu + **MEILLEUR** marque le meilleur tour *de cette voie* parmi tous.
- **Moyenne** — ton rythme moyen sur cette voie.
- **Consistance** — ta **consistance** sur cette voie, en % : combien de tes tours propres sont tombés dans les ±1,5 % de ton rythme. Le même chiffre que dans l'onglet Résultats.
- **Sorties** — combien de fois tu es sorti là (et, dessous, le temps perdu).
- **Pit-stops** — arrêts sur cette voie (avec le n° de tour, par ex. *T355*).

Il sert à voir **sur quelles voies tu rends le mieux ou le moins bien**, pas seulement ton chiffre global. Le rectangle bleu marque ta **voie de départ**.

**Courses à passages / répétition de voie.** Si la même voie est courue plusieurs fois, chaque voie se **dédouble par occurrence** (`1/2`, `2/2`…), pour comparer ton 1er passage avec le 2e par le même endroit.

![img: st-ocurrencia.png]

### Dispersion par voie

Le même graphique que l'onglet **Dispersion par voie** du direct, pour toute la course : chaque tour est un point dans la colonne de sa voie et la barre blanche, la médiane de ses tours propres. Il répond à : *quelle voie était la rapide ? Dans laquelle ai-je été le moins régulier ?* Ici aussi tu peux comparer avec jusqu'à 3 rivaux, voir une seule voie et séparer les passages.

### Progression (tour par tour)

![img: st-progresion.png]

Chaque tour de la course, dans l'ordre. Tu peux **choisir qui comparer**, filtrer par **manche** ou par **voie**, et afficher/masquer **sorties** (points rouges) et **pit-stops** (oranges). Avec le bouton *Δ Delta vs moyenne (« Δ Delta vs media »)*, chaque tour est dessiné comme différence par rapport à ta moyenne (meilleure vue pour juger ta régularité : plus c'est plat, mieux c'est). Il répond : *ai-je baissé en m'échauffant ? me suis-je effondré à la fin ? était-ce un pic isolé ou une tendance ?*

### Positions

![img: st-posiciones.png]

Une ligne par participant ; l'axe vertical est la **position** (P1 en haut). Si ta ligne monte, tu perds des positions ; si elle baisse, tu en gagnes. Il sert à voir **à quel moment** de la course s'est décidé ton résultat.

### Écart au leader

![img: st-gap.png]

Ta distance au leader **au fil du temps** (tu peux borner la plage de manches). La ligne qui baisse = tu te rapproches ; qui monte = tu t'éloignes. Il répond : *à quelle manche ai-je décroché ou récupéré ?*

Avec le sélecteur **Repos** tu choisis comment le lire dans les courses avec repos. **Avec repos**, c'est l'écart à la clôture de chaque manche : l'équipe qui se repose plonge jusqu'à ce que les autres se reposent aussi, et le graphique fait des dents de scie. **Sans repos** compare tout le monde **à nombre égal de manches courues** : l'axe devient « Manches courues » et le point 3 est chaque équipe après *sa* troisième manche face au meilleur après la sienne (au survol, tu vois de quelle manche réelle il s'agit). Si tous courent le même nombre de manches, le dernier point est l'écart final réel. Une manche avec couloir attribué et sans tours (une panne) compte comme courue : la perte se voit.

### Écart (grille)

![img: st-gapgrid.png]

La même idée mais en **tableau** : lignes = équipes, colonnes = manches, et chaque cellule les **tours de retard** à la clôture de cette manche (0 = leader). Le **bord doré** signale qu'il y a eu un **pit-stop** dans cette manche. Sous chaque « M{n} » figure l'**heure réelle** de départ de cette manche (dans ton heure locale ; survole pour voir la date et l'heure complètes) ; si une manche franchit **minuit**, son en-tête est surligné en **doré** pour le repérer d'un coup d'œil. Tu peux choisir 2 à 4 équipes pour voir l'écart **entre elles** (pas seulement contre le leader). Avec le sélecteur **Écart**, tu passes de **au leader** à **à celui de devant** : les tours d'avance qu'avait sur toi celui qui te précédait à la clôture de chaque manche. Le sélecteur **Repos** fonctionne comme dans le graphique : **sans repos**, chaque colonne est la 1re, 2e, 3e… manche courue de chaque équipe (sans heure ; au survol d'une cellule, tu vois de quelle manche réelle il s'agit).

### Statistiques avancées

![img: st-avanzadas.png]

L'analyse en profondeur d'un participant : **total de tours** (et propres), **meilleur**, **moyenne** (avec bascule *avec/sans sorties*), **Δ moyenne-meilleur**, **sorties · pit-stops** et **temps perdu**. En dessous, l'**évolution par voie** (ta moyenne piste par piste, pour voir où tu as été le plus rapide) et une carte par voie. Avec *Comparer avec (« Comparar con »)*, tu choisis un rival et une table **face à face** est générée avec les différences colorées (vert = mieux, rouge = pire).

### Pilotes (« Pilotos », endurances par équipes)

![img: st-pilotos.png]

Dans les endurances par équipes avec **pointage QR** (ou quand les tours portent déjà le pilote), l'onglet **Pilotes (« Pilotos »)** apparaît : la course répartie **pilote par pilote** au sein de chaque équipe. Pour chaque pilote :
- **Al volante** — le temps passé au volant (h:mm).
- **Mangas** — le nombre de manches qu'il a pilotées.
- **Vueltas** — les tours qu'il a faits.
- **V/h** — tours par heure de volant : le rythme qui permet de comparer des pilotes qui n'ont pas conduit le même temps.
- **Mejor** — son meilleur tour (sans sorties ni passage de départ).
- **Media** — sa moyenne (sans le passage de départ, comme celle de l'équipe).
- **Consistance** — sa consistance propre (la même que dans l'onglet Résultats).
- **Salidas** et **Pits** — combien de fois il est sorti et combien d'arrêts il a faits.

Le sélecteur en haut à droite change la vue :
- **Por equipo** (par équipe) — les équipes dans l'ordre du classement (position, couleur, nom et tours totaux) et, sous chacune, ses pilotes, de celui qui a conduit le plus longtemps à celui qui a conduit le moins. Le meilleur tour de chaque équipe s'affiche en **vert**.
- **Todos los pilotos** (tous les pilotes) — une seule table avec **#**, **Piloto**, **Equipo** et les mêmes colonnes. Clique sur le nom de n'importe quelle colonne pour trier : les temps vont du plus petit au plus grand au premier clic et le reste du plus grand au plus petit ; un autre clic inverse l'ordre.

![img: st-pilotos-todos.png]

**Comment les tours sont répartis.** Chaque tour va au pilote qui avait **pointé** dans cette équipe et cette manche **au moment où la voiture a franchi la ligne** (à l'heure réelle du passage) : un relais au milieu d'une manche répartit donc bien les tours, chacun récupère les siens. Les tours des pilotes **s'additionnent exactement** à ceux de l'équipe, avec les mêmes règles : le meilleur, sans sorties ni passage de départ ; la moyenne, sans le passage de départ.

**Si le pointage n'a pas couvert toute la course**, l'en-tête l'indique (p. ex. *« Fichaje QR: 6 de 24 mangas »*, 6 manches pointées sur 24). Les tours qui ne peuvent être attribués à personne — ceux des manches sans pointage et ceux d'avant qu'un pilote ne pointe en retard — vont dans une ligne **« Sin fichar »** (non pointé) de l'équipe, en gris et en italique. Il en va de même pour son temps : avant de pointer, il ne compte pas au volant, donc le temps et les tours de chaque pilote vont toujours de pair. Sans pointage QR mais avec le pilote enregistré sur chaque tour, l'en-tête l'indique : *« Piloto tomado de cada vuelta (sin fichajes QR) »*.

L'onglet apparaît aussi dans les **résultats publics** et dans **Exporter pour GitHub**, et l'**Excel** des résultats contient une feuille **Pilotes** (« Pilotos ») avec les mêmes données.

### Classement Le Mans (équipes)

![img: st-lemans.png]

Dans les courses par équipes existe en plus le **classement Le Mans** : le général en grand, avec **tours projetés**, total, **écart** au leader, moyenne, meilleur et **P/Monter** (le rythme dont tu aurais besoin pour rattraper celui de devant). Idéal pour les courses longues.

L'**écart** de ce tableau se lit **« a 2,8 v (35,5\") »** : la distance en tours **avec sa virgule** et, entre parenthèses, ce qu'il en coûterait de la rattraper à ton rythme. Et si une estimation porte un **astérisque orange**, ce chiffre est encore **provisoire** (première manche, pas encore au-delà de 60 %).

### L’Excel des résultats

Avec **Exporter ▾ → Excel** (course arrêtée ou terminée) tu emportes les résultats dans un tableur : **Résultats** (la grille par voie), **Classement**, **Classement par voie**, **Meilleur tour**, **Par voie** (une ligne par participant, voie et manche), **Pilotes** dans les endurances par équipes et, à la fin, **une feuille par équipe ou pilote** avec sa course tour par tour. Dans cette feuille chaque tour va dans la colonne de sa voie, avec la **moyenne** de chaque colonne en bas, et en dessous un second tableau donne l’**écart** de chaque tour avec cette moyenne (en vert s’il est plus rapide, en rouge s’il est plus lent). Les sorties sont marquées en rouge et les pit-stops en orange.

**Avec passages ou répétition de voie** (quand chaque équipe revient plusieurs fois sur la même voie, comme en endurance), chaque passage a sa propre colonne —**« Pista 1 · 1ª »**, **« Pista 1 · 2ª »**…, les mêmes que dans la feuille Résultats— et une ligne sous l’en-tête indique **dans quelle manche** il a eu lieu. La moyenne et l’écart sont ceux de chaque passage : tu peux comparer comment s’est passée la même voie à chaque tour de la rotation. Sans répétition de voie, il y a une colonne par piste.

> **Icônes et couleurs que tu verras :** point bleu + **MEILLEUR** = meilleur tour de cette voie · rectangle bleu = voie de départ · **bord doré** = il y a eu un pit-stop dans cette manche · tendance **▲/▼** = tu es monté/descendu par rapport à la manche précédente.

## 10. Glossaire

- **Consistance** — ta régularité tour par tour : le **% de tes tours propres qui tombent dans les ±1,5 % de ton temps typique de cette manche**. Le calcul se fait manche par manche et s'agrège par tours. Plus c'est élevé = plus constant.
- **±ÉT (écart-type) robuste** — les secondes que tu oscilles, en plus ou en moins, par rapport à ton rythme typique de la manche, calculées de façon à ce qu'**un mauvais tour isolé ne les gonfle pas**. Regarde ce chiffre autant que le %.
- **Moyenne** — moyenne simple de tes temps de tour, sans le passage de départ (ton premier tour complet, lui, **y entre**). Inclut sorties et pits. C'est celle qu'utilise la projection, et elle colle à TicTac à la milliseconde près.
- **Moyenne propre** — ta moyenne en comptant seulement les tours normaux (sans sorties, selon la règle de *Sortie* de ce glossaire). Elle sert pour le Δ et pour détecter les incidents, pas pour projeter.
- **Passage de départ (warmup / passage partiel)** — le premier passage sur la ligne de la manche : de la grille à la ligne, en partant à l'arrêt. C'est un demi-tracé, pas un tour, donc il ne compte ni pour la moyenne, ni pour le meilleur, ni pour la consistance. **Celui-là seulement** : le premier tour complet qui suit compte pour tout.
- **Tour de drapeau** — le dernier tour que tu passes au moment où le drapeau tombe sur ta manche. PitWall attend quelques secondes ce passage (**Réglages → Préférences → « Espera de cruces tras el final »**, l'Attente des passages après la fin ; 0 la désactive) pour l'enregistrer avec son **temps réel** ; si le passage n'arrive pas, il le rétablit avec ta **moyenne**. C'est de ce tour que viennent ta virgule et l'instant du passage qui départage quand vous terminez avec le même nombre de tours (la virgule peut être corrigée à la main ; voir *Virgule*).
- **Sous-minimum** — un temps en dessous du minimum de tour de la course. Passage fantôme impossible ; il est toujours écarté.
- **Sortie (exit)** — un tour qui dure plus que ton tour le plus rapide sur cette voie pendant la manche + 1,5 s (la même règle que les « tours lents » de TicTac). Compte pour la moyenne (c'est du temps réel perdu) mais pas pour ton meilleur tour. En direct, c'est provisoire : si tu améliores ton meilleur tour, des tours précédents peuvent devenir des sorties.
- **Pit-stop** — arrêt aux stands. Compte comme du temps, pas comme meilleur tour.
- **Virgule** — la fraction de tour que tu as parcourue : en course, ce que tu as fait depuis ton dernier passage sur la ligne ; à la fin, celle que tu avais quand le drapeau est tombé. Elle compte dans la distance au leader et départage quand vous avez le même nombre de tours, sauf si vous terminez tous les deux dans la **même manche** : là, c'est celui qui est passé le premier qui passe devant (voir *Tour de drapeau*). Si l'automatisme se trompe (une voiture qui est sortie ou s'est arrêtée et qui continue d'« avancer » dans l'estimation), l'opérateur peut la **corriger à la main** avec le bouton **Secteurs** (« Sectores »), qui apparaît à la fin de chaque série pour saisir le secteur final de chaque participant,, après avoir activé **Réglages → Préférences → « Corrección manual de la coma »** (automatique par défaut ; avec ce réglage désactivé, les corrections enregistrées sont ignorées). Une virgule corrigée **l'emporte** au départage devant « qui a passé la ligne en premier ».
- **Projection** — estimation de ton résultat final en additionnant toutes les manches : temps total de course divisé par ta moyenne, plus la virgule déjà parcourue.
- **Estimation provisoire (\*)** — l'astérisque orange à côté d'une estimation : l'équipe en est à sa première manche et n'a pas dépassé les 60 % de celle-ci, sa référence n'est donc pas figée et le chiffre peut encore bouger.
- **Écart** — ta distance à une autre voiture (ou au leader), en tours **avec la virgule**, en secondes (ces tours × ta moyenne) ou par minute. Il se lit *« a 2,8 v (35,5\") »*.
- **PitWall Lap** — le site web mobile de ton équipe (accès par PIN) : ta position projetée, tes cartes de rythme et la voix qui annonce les tours. Seulement dans les courses par équipes.
- **Pole en direct** — tableau en lecture seule pour suivre le tour qualificatif de la pole : qui est en piste, ordre de départ et classement provisoire. Accessible depuis la page d'accueil invité (pole en cours) ou depuis Live-stats.
- **Occurrence** — chaque fois que tu cours la même voie dans les courses à passages/répétition de voie (`1/2`, `2/2`…) ; permet de comparer un passage avec un autre.
- **P/Monter** — dans le classement Le Mans, le rythme (moyenne par tour) dont tu aurais besoin pour atteindre l'équipe de devant.
- **Voie de départ** — la voie depuis laquelle tu as démarré ; dans la grille des résultats, elle est marquée par un cadre bleu.
- **V/h** — dans l'onglet Pilotes, tours par heure de volant : les tours du pilote divisés par son temps au volant. Sert à comparer des pilotes qui n'ont pas conduit le même temps.
- **Sin fichar (non pointé)** — dans l'onglet Pilotes, la ligne de chaque équipe qui regroupe les tours qu'on ne peut attribuer à aucun pilote : manches sans pointage QR ou tours antérieurs au premier pointage.
- **Médiane** — le temps qui se trouve au milieu quand on trie les tours : la moitié sont plus rapides et l'autre moitié plus lents. Contrairement à la moyenne, un mauvais tour isolé ne la fait pas bouger. C'est la barre blanche du graphique de dispersion.

---

**En une phrase :** regarde ta **position projetée** pour savoir où tu finis, baisse ta **moyenne** pour monter, et aplatis ta **consistance** (réduis le ±ÉT) pour arrêter d'offrir du temps tour après tour.

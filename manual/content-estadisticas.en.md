# Manual for reading the Live / Statistics views

A guide for drivers. No jargon. The idea is simple: **what each number tells you and how to use it to go faster and more consistently.**

In PitWall you race by **lanes** (C1, C2, C3…) and you keep **rotating lanes heat to heat**. That's why there are two ways to look at your race: **what's happening NOW in this heat** and **how you'll end up AT THE END** when you add up all your heats. This manual teaches you to read both.

---

## 1. The live screen

![img: 20-live-timing.png]

It's the screen of the heat in progress. What you see in real time, lap by lap.

**Clocks per track (C1, C2, C3…).** If the race uses several tracks at once, at the top you have one clock for each. Each clock marks the time of that heat on that track. When the clock reaches zero, that heat ends and everyone rotates lanes.

**Lane cards.** One card per car on track, designed to be read from a distance: the **last lap** is shown large with the **total** beside it and, below, best lap, average, Gap V and laps in the heat. The figures resize to fit the card. What you read on each one:

- **TOTAL** — laps accumulated so far in the heat.
- **LAST** — your last complete lap. It's your immediate reference: are you improving or dropping off?
- **AVERAGE** — your average pace in the heat (a simple average of your laps, not counting the **start crossing**; your first complete lap **does** count). It's what really matters for winning in endurance: not the odd fast lap, but sustained pace.
- **BEST** — your best valid lap of the heat.

**Card colours and alerts.**
- **Purple with “RACE RECORD”** — that last lap is the fastest lap of the whole race.
- **Blue with “PIT”** — that lap included a pit stop; it doesn't mean you are slow.
- **Driver at the wheel** with a **bar** of the time they have driven in the race against the per-driver maximum: **amber** from 85 %, **red** once over it. **“NO DRIVER”** = that lane has not checked in and the heat is running.
- **Alerts**: exits, pit stops (**“PIT 2”**) and tyre sets used out of the total (**“4/12”**). A pit stop or tyre change that has just happened is highlighted for a few seconds.
- **Rest**: whoever is not racing this heat shows position, team, laps and **“REST x/y”**.

**Fastest lap banner.** When someone sets the fastest lap of the moment, a highlighted alert pops up. If it's yours, good. If it's a rival's, it's the benchmark to beat.

### The two live views (the "View" button)

With the View (“Vista”) button you choose how the lanes are shown. There are two modes:

**Horizontal rows** — one row per lane, very comfortable to read. When the teams do not fit in one column, the view splits into **two columns**, each with its own header, so you see everyone at once (up to 40 on a 1080p screen). In races with driver shifts, the driver is shown under the team.

![img: 31-vista-1.png]

**Cards with details** — one card per lane with everything described above: big last lap, total, best, average, Gap V, driver and alerts. With the **projected standings alongside** open, the cards drop best, average and Gap V (they are already in the standings) and keep the laps in the heat under the total.

![img: 31-vista-3.png]

The old *Compact grid* no longer exists: if you had it selected (or open a link with `?view=2`), the cards open instead. The order of cards and rows —by **projected standings** or by **actual laps**— is chosen in **Settings → Preferences → Live view order**; with actual laps, Gap V is not shown.

---

## 2. Live-stats: the tabs

Live-stats is the statistics view. It has five tabs and each one answers a different question. If you are not sure what a figure means, hover over its name (or tap it on your phone): the ones with a **dotted underline** show a short explanation.

**Current heat.**

![img: 21-livestats-manga.png]

The classification of **this** heat, with the detail of each driver: **L** (laps), **BEST**, **AVERAGE**, **Δ** (delta, your margin), **EXITS** and **LOST** (time lost in exits). Look at it to know how you're doing NOW, who you share a lane with and who leads your heat.

**Projected classification.**

![img: 22-livestats-proyectada.png]

The estimated position **at the end of the race**, when everyone has completed all their heats. It's the one that really matters to know if you're winning. Look at it to know your REAL position in the overall, not just in the heat you're running.

**Lane comparison.**

![img: 23-livestats-carril.png]

How each lane performs. Some lanes are faster than others. Here you see the differences between C1, C2, C3… Look at it to know if your current lane helps or penalizes you, and which lanes you have left to run.

**Gap by heat.**

The laps each team or driver is behind the leader **at the end of every heat**, as a chart (one line per entrant, with the leader at 0 at the top) and as a **grid** (rows = entrants, columns = heats). It is the same as «Gap to leader» and «Gap (grid)» in Results, but while the race is running. Only **finished** heats count, and it updates when each one ends. In the grid you choose whether the gap is **to the leader** or **to the car ahead**, and you can tick 2 to 4 entrants to see the gap between them only. Look at it to know *in which heat* you gained or lost ground. The chart and the grid have the **Rests** selector, as in Results: **without rests** compares after the same number of heats raced, so whoever rests doesn't drop.

**Lap scatter by lane.**

Every lap of the race, including the heat in progress, each one as a **dot** in its lane's column: the higher, the slower. The **white bar** is the **median** of that lane's clean laps; below the chart you get each lane's median and lap count. A **low** cloud is a fast lane; a **tight** cloud, a consistent lane; loose dots at the top are laps with problems. If you pick your team or driver, your laps are shown in colour and everyone else's in grey: you see in which lane you beat the rest and in which you don't. **«Include offs and pit stops»** adds those laps (▲ off, ◆ pit stop). In very long races a **sample** of the laps is drawn (the chart says so); offs, pit stops and medians always use all of them.

**Compare with**: with your team or driver picked, add up to 3 rivals. Each one gets its own colour and band within every lane, with its median bar, and a table below gives each one's median per lane, their laps and the gap to the first one (green if faster, red if slower). With **Lane** you see just one, bigger. And if lanes repeat in the race (an endurance with several rotation rounds), **«Passes separately»** splits each lane into its 1st pass, 2nd… and the table says which heat each one was: you see whether the lane or the car got better or worse over the race. With all passes together you can get a double cloud that misleads.

**Quick rule:** *Current heat* = the snapshot of now. *Projected* = how you finish. *Lane* = why your pace changes from heat to heat. *Gap by heat* = where ground was gained or lost. *Scatter* = which lane is faster and more consistent.

---

## 3. Your panel (My panel)

![img: 21b-livestats-mipanel.png]

Choose your driver and you'll have your own panel with cards. One by one:

**POSITION.** Watch out for this one: it's your **PROJECTED race position**, not the heat one. It tells you where you'll finish if the pace holds. If in your heat you're 4th but your panel says P1, it means that adding up all the heats you're first. Trust this one.

**HEAT LAPS.** How many laps you have in the current heat.

**BEST.** Your best valid lap. "Valid" means that **it does NOT count**:
- the **start crossing** (from the grid to the line, starting from a standstill: it's half the layout, not a lap),
- nor a **partial crossing** (a lap that's really half a lap miscounted),
- nor times **below the minimum** of the race (impossible ghost crossings).

Careful with this one: **your first complete lap DOES count** — it's real pace and it can perfectly well be your best lap. The only thing discarded is that first crossing from a standstill. So your BEST is a truly real lap, never a gifted number nor a good lap that gets lost.

**AVERAGE.** Your average pace. A simple average of your race laps (includes exits and pit-stops; only excludes the **start crossing**). It's exactly the same criterion TicTac uses, to the millisecond. It's the number the projection uses to estimate where you finish. **Lower your average and you climb in the overall.**

**Δ (avg–best).** It's your **clean average minus your best lap**. That is: how much margin you have left. A small Δ = you almost always run flat out, very little to shave off. A big Δ = you have pace but lose it on many laps: that's where your gold is, in being more consistent. The "clean average" here doesn't count exits or pits, only your normal running.

**EXITS / PIT-STOPS.** How many times you've gone off and how many stops you've made. Each exit costs you time and positions. PitWall counts exits with the same rule as TicTac's “slow laps”: any lap that takes **longer than your fastest lap on that lane during the heat + 1.5 s** is an **exit** (the first lap included). If it also takes twice your clean average or more, it's a **pit-stop (🔧)**. **Flag laps** (timed or restored) and the laps PitWall restores after a **connection drop** never count as exits.

**Live, the mark is provisional.** Your fastest lap keeps dropping during the heat, and the limit drops with it. Example: at minute 1 your best is 10.20 s → limit 11.70 s, so an 11.50 s lap is **not** an exit. At minute 6 you do 9.80 s → the limit drops to 11.30 s and that 11.50 s lap **now counts as an exit**. That's why the exit counter can go up while you're driving well. When the heat ends everything is rechecked against the final fastest lap. This rule doesn't change the comma or the tie-break, and races run before v1.38.0 keep their exits as they were counted.

**Time lost in exits.** What those exits cost you, in seconds. Put it in context: sometimes a single exit is worth more positions than tenths of pace throughout the whole heat. Here you see it clearly.

---

## 4. PitWall Lap: your race on the phone

![img: 45-lap-access.png]

**PitWall Lap** is the web page you open on the **phone from your box** to follow your race live, without installing anything. It's only for **endurance (team) races**. It's read-only: you consult your timing, you don't control the race.

**How you get in.** The organization gives you the address (something like `http://<server-IP>:3000/lap/<race>`) and a **4-digit PIN** for your team. You open the address, pick your **team** in the list, enter the **PIN** and press Enter (“Entrar”). With Change team (“Cambiar equipo”) you can log out and log in with another.

> The organization may have **turned the PIN off** for this event: then there's no PIN field and you get in just by picking your team from the list.

![img: 48-lap-team-panel.png]

**Your panel.** At the top, your **position** in large: it's the **projected** one (where you'll finish adding up all the heats), the same one you see in the live screen and in the overall — not the standalone heat one. Below, your distance to the leader (*"N laps down"*, *"level"* or *"🏁 Race leader"*). The status line tells you live **which heat and lane you're on and how much is left** (or *"Resting"* / *"Waiting for next heat"* / *"Race finished"*). And the cards:

- **Last lap** — your last lap (blinks when it updates).
- **Best lap** — your best valid lap.
- **Laps** — total accumulated over the whole race.
- **Race average** — your accumulated average pace (the one the projection uses).
- **Pit stops** — stops made.
- **Gap to leader** — how many laps behind the first.

If projection is active, Estimate at the finish appears with your **estimated position** and your **projected laps**.

**Rival tracking.** Further down, the **“Seguimiento · mangas terminadas”** (Tracking · finished heats) section compares your pace with that of the teams you want to keep an eye on. There is a card for your own team (highlighted, labelled **Tú** — “You”) and one for each rival you follow, **up to 5**. Each card is a **per-lane** table with a **Total** row:

- **Vueltas** (Laps) — every valid lap on that lane (including the first lap of each heat).
- **Rápida** (Fastest) — the best lap on that lane, not counting the first lap or exit laps.
- **Media** (Average) — the average pace including exit laps (without the first lap).
- **Limpia** (Clean) — the average pace without exit laps or the first lap: your “pure” pace on that lane.

Only **finished heats** count: the heat in progress is left out until it closes, and then the table updates on its own. To choose rivals, open **“Elegir equipos a seguir (hasta 5)”** (Choose teams to follow, up to 5), tick the boxes and press **Guardar** (Save). The list belongs **to the team, not the phone**: every phone in your pit box sees the same rivals and, if someone changes it, the others update automatically.

> The criteria are the same as the per-lane matrix in live statistics, so the figures match across both screens.

**The voice (lap caller).** With the 🔊 Voice (“🔊 Voz”) button you enable the announcer (it starts **off**: you have to tap the screen once so the phone allows the audio to play). It calls out the **time of each lap**, and warns of **position change**, **half heat**, **last minute**, **last 30 s** and **end of heat**. In ⚙️ Voice settings (“⚙️ Ajustes de voz”) you enable/disable each alert and, in the advanced block, that it call out every X minutes your **lane average**, the **gaps with rivals** or the **average needed to climb** a position.

**Screen always on.** While the panel is open, the screen **doesn't turn off**; after **30 seconds without touching it, it dims** (to not waste battery or bother you), but **the voice keeps calling out**. Touch the screen to light it up again.

> Tip: log in with the PIN, enable the **Voice**, leave the phone in the box and listen. It's the way to stay informed without taking your eyes off the track.

**Native app (alternative).** If the team would rather install an app than use the web, there's also the **native PitWall Lap app** (iOS/Android): the same timing and voice, but no PIN — it discovers the server on its own on the local network — plus extras like **live tyre strategy**, **Pole**, **History** and **Training**. It's covered in detail in the *Usage manual*, section *PitWall Lap*.

> **You can now log in from the pole itself**, no need to wait for it to finish and for lanes to be handed out: as soon as the race is confirmed, your team already exists (with its PIN) and your panel tells you if it's your turn now, with a live timer for your attempt and the voice calling out every lap. Once the pole ends, the panel switches on its own to showing your result (position and time) — see *Live pole*.

## 5. Live pole

![img: 46-pole-results.png]

If the race has a **pole** (the qualifying lap that decides the starting order), you can follow it live even if you're not the one running it.

- From the **guest home**, while a pole is under way a **card** appears that takes you straight to its board.
- You can also get there from **Live stats**.

It's a **read-only** view: there are no start, stop or next-driver buttons, just what's happening: **who's on track right now**, the **starting order** still to run and the **provisional classification** (fastest to slowest) as times are recorded. It updates on its own, without reloading. It also **announces the times** out loud, in the page's language: “New pole” if someone beats it, “Best lap” if the driver on track improves their own and, otherwise, just the time. If you don't want to hear it, switch off **Announce times** in the top bar: it only affects your device.

> If your team is competing in the endurance race that follows the pole, as soon as the race is confirmed you already have your **PitWall Lap panel** active — you can follow your own pole attempt right there, voice included (see *PitWall Lap: your race on the phone*).

## 6. Consistency

![img: 26-livestats-cons-con.png]

The most important card for improving. **Consistency measures your lap-to-lap regularity**: whether you always do the same time or whether you jump around.

**What the % is.** It's the **percentage of your clean laps that fall within ±1.5% of your typical time in that heat**. If in a heat your typical time (the median) is 10.00 s, the band runs from 9.85 s to 10.15 s: every lap inside it counts as clean pace. 85% means 17 out of every 20 laps were at your pace; 100% is running every lap glued to it. It's counted **heat by heat** —changing car or lane between heats doesn't count as inconsistency, each heat is measured against its own pace— and the final number is over all the laps of the race: where you drove the most, it weighs the most. It's robust by design: a crazy lap falls outside the band and doesn't ruin your median.

**The ±SD in seconds (more useful than the %).** Next to the % you'll see something like *±0.13 s*. They are the seconds you swing, up or down, from your pace in that heat, measured so that **a single bad lap doesn't inflate it** (with one traffic lap, the usual ±SD blows up; this one doesn't). Pay as much attention to it as to the %: a ±0.13 s tells you directly how tight you run and it discriminates better between two drivers with a similar %. **Goal: reduce your ±SD.**

**Color levels.** The system classifies you by the % of laps inside your band:

- **Excellent** — 90% or more. Clockwork running.
- **Good** — 75% or more. Solid.
- **Irregular** — 60% or more. You jump around, there's time to gain by being finer.
- **Erratic** — below 60%. A lot of instability; focus on finishing clean laps before attacking.

**Which laps count.** Only clean laps, and from the **second lap** on: out go the start crossing, exits, pit-stops, ghost laps and automatic replacements. A heat with fewer than 3 valid laps doesn't count towards the number.

**Two things worth knowing.** Very slow laps don't fall inside the band, so they **lower your %** even if they don't shift your median — exactly what you want: they show how many times you really ran at your pace. And on very short tracks the % tends to come out a little lower than on long ones: compare yourself above all within your own race and track.

**Minimum laps.** You need at least **3 valid laps** (which, removing the start crossing, are about 4 times across the line) for the number to appear; until then you'll see a dash (—).

---

## 7. The charts

Each chart has three modes. They change according to what you want to see.

**Lap time.** The classic: each point is a lap and its time. You read the shape of your race. Do you drop off as you warm up? Do you fade at the end because of the car or because of you? An isolated spike (an exit) or a trend? It serves to see where you gain and where you lose throughout the stint.

**Around the average.**

![img: 24-livestats-chart-media.png]

Here each lap is drawn as a difference from your average: above = slower lap, below = faster. It's the best view for **consistency**: the flatter and closer to zero your line is, the more regular you are. The spikes upward are your bad laps. Visual goal: flatten the line.

**Lap gap.**

![img: 25-livestats-chart-gaplaps.png]

Your distance to the leader over time (X axis = minutes of the heat; Y axis = the gap to the leader you choose). Up = you lose ground; down = you close in. It serves to see AT WHICH MOMENT of the heat you won or lost the race, and whether the gap is stable or slipping away from you.

---

## 8. Projection and gaps

![img: 22-livestats-proyectada.png]

**Projected position vs heat position.** They're different things and both matter:

- **Heat** — where you are in the heat you're running now. Useful for your direct duel on track.
- **Projected** — where you'll finish the race adding up all the heats. It's your REAL position in the overall. The projection estimates your total laps by dividing the total race time by your average. **Lowering your average = better projection.**

Important: the projected position is **the same everywhere** (live card, Overall Classification and Lap panel). If you see P2 in one place, you see P2 everywhere. There aren't two truths.

**The provisional estimate (the asterisk \*).** If you see an **orange asterisk** next to an estimate, it means that figure **hasn't settled yet**: that team is in its **first heat** and hasn't gone past **60 %** of it, so PitWall doesn't have a solid reference for its pace from the start. The number can still move. As soon as the heat crosses that point, the asterisk disappears and the reference is locked in. You'll see it in the **Le Mans classification** and in the **live stats**; hover over it and the explanation appears.

**The distance carries the fraction (and is also given in seconds).** The gap to the leader is **not** rounded to whole laps: it includes the **fraction** of a lap you've already covered. That's why the label no longer reads *"+3 vlts."* but something like **"a 2,8 v (35,5\")"** — 2.8 laps behind, worth 35.5 seconds:

- **2,8 v** is the real distance in laps, decimal included.
- **35,5"** is what it would cost you to make it up **at your own pace** (those 2.8 laps × your average). It's the same number TicTac calls out.

Where the fraction comes from: **with the heat running** it's the **live** fraction —what you've covered since your last time across the line—, so the distance moves with you within the lap; **with the heat finished, or if you're resting**, it's the fraction you had **as the flag fell**. Before this, when the flag fell you lost all trace of who was further ahead on the road, and two cars 2.8 laps apart looked exactly like two cars 3.0 apart.

**Types of gap.**

- **Gap to leader** — how far you are from the first.
- **Gap by laps** — the distance expressed in laps, **with its fraction** ("I'm 2.8 laps down", not "3").
- **Gap in seconds** — that same distance turned into time using **your** average. That's what you have to claw back.
- **Gap by minute** — how the distance evolves with time, to see if you're closing in or dropping off.

When two drivers have the same laps, the first thing that decides is **who crossed the line first**: if both finished in the **same heat** and the crossing instant is known, the one who went past the line first goes ahead. The exception: if either of them has the **fraction corrected by hand** (see *Fraction*), that fraction wins, because the crossing instant is exactly the data that deceives you when a car has stopped. If not (different heats or old races without that data), the **fraction** breaks the tie: the fraction of a lap you'd completed just as the flag fell. Running right to the end can give you that extra fraction that moves you up a position. And if you're level on the fraction too, the accumulated **total time** decides.

## 9. The Results view (after the race)

When the race ends, **Results** is where everything is analyzed calmly. It has several **tabs**; each one answers a different question. At the top you always see the **fastest lap of the race** (who and on which lane). As in the live view, hover over (or tap) the name of any figure with a dotted underline to see what it means.

### Results (the grid by lane)

![img: st-comparativa.png]

It's the main table. One row per participant and, for **each lane** they went through, five stacked data points:
- **Fastest** — your best lap on that lane. The blue dot + **BEST** marks the fastest lap *of that lane* among everyone.
- **Average** — your average pace on that lane.
- **Consistency** — your **consistency** on that lane, in %: how many of your clean laps fell within ±1.5% of your pace. The same figure as in the Results tab.
- **Exits** — how many times you went off there (and, below, the time lost).
- **Pit-stops** — stops on that lane (with the lap number, e.g. *L355*).

It serves to see **which lanes you perform better or worse on**, not just your global number. The blue rectangle marks your **starting lane**.

**Passes / repeat-lane races.** If the same lane is run several times, each lane is **split by occurrence** (`1/2`, `2/2`…), to compare your 1st pass with the 2nd on the same spot.

![img: st-ocurrencia.png]

### Lap scatter by lane

The same chart as the live **Lap scatter by lane** tab, for the whole race: each lap is a dot in its lane's column and the white bar is the median of its clean laps. It answers: *which lane was the fast one? Where was I least consistent?* Here too you can compare with up to 3 rivals, see a single lane and split the passes.

### Progression (lap by lap)

![img: st-progresion.png]

Every lap of the race, in order. You can **choose who to compare** with, filter by **heat** or by **lane**, and show/hide **exits** (red dots) and **pit-stops** (orange). With the Δ Delta vs average (“Δ Delta vs media”) button each lap is drawn as a difference from your average (better view to judge your regularity: the flatter, the better). It answers: *did I drop off as I warmed up? did I fade at the end? was it an isolated spike or a trend?*

### Positions

![img: st-posiciones.png]

One line per participant; the vertical axis is the **position** (P1 at the top). If your line goes up, you lose positions; if it goes down, you gain. It serves to see **at which moment** of the race your result was decided.

### Gap to leader

![img: st-gap.png]

Your distance to the leader **over time** (you can restrict the range of heats). The line going down = you close in; going up = you drop away. It answers: *in which heat did I drop off or recover?*

With the **Rests** selector you choose how to read it in races with rests. **With rests** is the gap at the close of each heat: the team that rests drops until the others rest too, so the chart looks like a saw. **Without rests** compares everyone **after the same number of heats raced**: the axis becomes «Heats raced» and point 3 is each team after *its* third heat against the best after theirs (hover to see which real heat it was). If everyone races the same number of heats, the last point is the real final gap. A heat with an assigned lane and no laps (a breakdown) counts as raced, so what was lost shows.

### Gap (grid)

![img: st-gapgrid.png]

The same idea but in a **table**: rows = teams, columns = heats, and each cell the **laps of disadvantage** at the close of that heat (0 = leader). The **gold border** warns that there was a **pit-stop** in that heat. Below each «M{n}» you'll see the **real time** that heat started (in your local time; hover to see the full date and time); if a heat crosses **midnight**, its header is highlighted in **gold** so you can spot it at a glance. You can pick 2–4 teams to see the gap **between them** (not just against the leader). With the **Gap** selector you switch between **to the leader** and **to the car ahead**: the laps the car just in front had on you at the end of each heat. The **Rests** selector works as in the chart: **without rests**, each column is each team's 1st, 2nd, 3rd… heat raced (no time; hover a cell to see which real heat it was).

### Advanced statistics

![img: st-avanzadas.png]

The deep analysis of a participant: **total laps** (and clean ones), **best**, **average** (with *with/without exits* toggle), **Δ avg–best**, **exits · pit-stops** and **time lost**. Below, the **evolution by lane** (your average track by track, to see where you were faster) and one card per lane. With **Compare with** you pick a rival and a **head-to-head** table is generated with the differences colored (green = better, red = worse).

### Drivers (team endurance races)

![img: st-pilotos.png]

In team endurance races with **QR check-in** (or when the laps already carry the driver) a **Drivers** tab appears: the race broken down **driver by driver** within each team. For each driver:
- **Driving time** — how long they drove (h:mm).
- **Heats** — how many heats they drove in.
- **Laps** — the laps they did.
- **L/h** — laps per hour of driving: the pace that lets you compare drivers who drove for different amounts of time.
- **Best** — their best lap (without exits or the start crossing).
- **Average** — their average (without the start crossing, same as the team's).
- **Consistency** — their clean consistency (the same as in the Results tab).
- **Exits** and **Pits** — how many times they went off and how many stops they made.

The selector at the top right switches the view:
- **By team** — teams in standings order (position, colour, name and total laps) and, under each one, its drivers, from the one who drove longest to the one who drove least. Each team's best lap is shown in **green**.
- **All drivers** — a single table with **#**, **Driver**, **Team** and the same columns. Click any column name to sort: times go from lowest to highest on the first click and everything else from highest to lowest; another click reverses the order.

![img: st-pilotos-todos.png]

**How laps are shared out.** Each lap goes to the driver who was **checked in** for that team and that heat **when the car crossed the line** (at the real time of the crossing), so a driver change in the middle of a heat splits the laps correctly: each driver gets their own. The drivers' laps **add up exactly** to the team's, with the same rules: best lap without exits or the start crossing; average without the start crossing.

**If check-in didn't cover the whole race**, the header says so (e.g. *"QR check-in: 6 of 24 heats"*). Laps that can't be assigned to anyone — those from heats without check-ins and those before someone checked in late — go into a **"Not checked in"** row for the team, in grey italics. The same goes for their time: before checking in it doesn't count as driving time, so each driver's time and laps always match. With no QR check-ins but the driver stored on each lap, the header says *"Driver taken from each lap (no QR check-ins)"*.

The tab also appears in the **public results** and in **Export for GitHub**, and the results **Excel** has a **Drivers** sheet with the same data.

### Le Mans classification (teams)

![img: st-lemans.png]

In team races there's also the **Le Mans classification**: the overall in large, with **projected laps**, total, **gap** to the leader, average, best and **P/Climb** (the pace you'd need to catch the one ahead). Ideal for long races.

The **gap** in this table reads **"a 2,8 v (35,5\")"**: the distance in laps **with its fraction** and, in brackets, what it would cost to make it up at your pace. And if an estimate carries an **orange asterisk**, that figure is still **provisional** (first heat, not yet past 60 %).

### The results Excel

With **Export ▾ → Excel** (with the race stopped or finished) you take the results to a spreadsheet: **Results** (the grid by lane), **Standings**, **Standings by lane**, **Best lap**, **Per lane** (one row per participant, lane and heat), **Drivers** in team endurance races and, at the end, **one sheet per team or driver** with their race lap by lap. In that sheet each lap goes in its lane's column, with each column's **average** at the bottom, and a second table below gives each lap's **difference** from that average (green if faster, red if slower). Offs are marked in red and pit stops in orange.

**With passes or lane repeats** (when each team comes back to the same lane several times, as in an endurance race), each pass gets its own column —**«Lane 1 · 1ª»**, **«Lane 1 · 2ª»**…, the same as in the Results sheet— and a row under the header says **which heat** it was. The average and the difference are per pass, so you can compare how the same lane went in each round of the rotation. Without lane repeats there is one column per lane.

> **Icons and colors you'll see:** blue dot + **BEST** = fastest lap of that lane · blue rectangle = starting lane · **gold border** = there was a pit-stop in that heat · trend **▲/▼** = you went up/down compared to the previous heat.

## 10. Glossary

- **Consistency** — your lap-to-lap regularity: the **% of your clean laps that fall within ±1.5% of your typical time in that heat**. It's counted heat by heat and aggregated by laps. Higher = more consistent.
- **Robust ±SD (standard deviation)** — the seconds you swing, up or down, from your typical pace in the heat, calculated so that **a single bad lap doesn't inflate it**. Watch this number as much as the %.
- **Average** — a simple average of your lap times, without the start crossing (your first complete lap **does** go in). Includes exits and pits. It's the one the projection uses, and it matches TicTac to the millisecond.
- **Clean average** — your average counting only normal laps (without exits, as defined under *Exit* in this glossary). Used for the Δ and to detect incidents, not to project.
- **Start crossing (warmup / partial crossing)** — the first time you cross the line in the heat: from the grid to the line, starting from a standstill. It's half the layout, not a lap, so it doesn't count for average, best or consistency. **Only that one**: the first complete lap that comes after counts for everything.
- **Flag lap** — the last lap you cross as the flag falls on your heat. PitWall waits a few seconds for that crossing (**Settings → Preferences → "Wait for crossings after the end"**; 0 disables it) to save it with its **real time**; if the crossing doesn't arrive, it restores it using your **average**. Your fraction and the crossing instant that breaks ties when two of you end on the same laps come from that lap (the fraction can be corrected by hand; see *Fraction*).
- **Sub-minimum** — a time below the race's minimum lap. An impossible ghost crossing; always discarded.
- **Exit** — a lap that takes longer than your fastest lap on that lane during the heat + 1.5 s (the same rule as TicTac's “slow laps”). Counts for the average (it's real time lost) but not for your best lap. Live it's provisional: if you improve your fastest lap, earlier laps can become exits.
- **Pit-stop** — a stop in the pits. Counts as time, not as best lap.
- **Fraction** — the fraction of a lap you've covered: while running, what you've done since your last time across the line; at the end, the one you had as the flag fell. It counts in the distance to the leader and breaks the tie when two of you have the same laps, unless you both finish in the **same heat**: there the one who crossed first goes ahead (see *Flag lap*). If the automation gets it wrong (a car that goes off or stops and keeps “moving forward” in the estimate), the operator can **correct it by hand** with the **Sectors** button, which appears when each batch ends to enter each participant's final sector,, after turning on **Settings → Preferences → "Manual correction of the fraction"** (automatic by default; with it off, saved corrections are ignored). A corrected fraction **wins** the tie-break ahead of “who crossed the line first”.
- **Projection** — an estimate of your final result by adding up all the heats: total race time divided by your average, plus the fraction you've already covered.
- **Provisional estimate (\*)** — the orange asterisk next to an estimate: the team is in its first heat and hasn't gone past 60 % of it, so its reference isn't locked in and the number can still move.
- **Gap** — your distance to another car (or to the leader), in laps **with the fraction**, in seconds (those laps × your average) or per minute. It reads *"a 2,8 v (35,5\")"*.
- **PitWall Lap** — your team's mobile web page (PIN access): your projected position, your pace cards and the voice that calls out the laps. Only in team races.
- **Live pole** — a read-only board for following the pole's qualifying lap: who's on track, the starting order and the provisional classification. Reachable from the guest home (while a pole is under way) or from Live stats.
- **Occurrence** — each time you run the same lane in passes/repeat-lane races (`1/2`, `2/2`…); it lets you compare one pass with another.
- **P/Climb** — in the Le Mans classification, the pace (average per lap) you'd need to catch the team ahead.
- **Starting lane** — the lane you started from; in the results grid it's marked with a blue box.
- **L/h** — in the Drivers tab, laps per hour of driving: the driver's laps divided by their driving time. Used to compare drivers who drove for different amounts of time.
- **Not checked in** — in the Drivers tab, each team's row with the laps that can't be assigned to any driver: heats without QR check-in or laps before the first check-in.
- **Median** — the time in the middle when you sort the laps: half are faster and the other half slower. Unlike the average, a single bad lap does not move it. It is the white bar in the scatter chart.

---

**In one sentence:** look at your **projected position** to know where you finish, lower your **average** to climb, and flatten your **consistency** (reduce the ±SD) to stop gifting time lap after lap.

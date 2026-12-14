# User manual — PitWall (organization / race direction)

A guide for whoever **operates** PitWall: setting up the race, running it live, fixing laps and producing results.

---

## 1. Introduction
![img: 01-home.png]

**PitWall** is the timing and management system for slot racing. It detects each car crossing the finish line through the timing hardware, with several compatible options:

- **DS** (**DS-300**, DS-200, DS-030 or DS-080) — via **serial port**. You can combine **up to 6 DS-300 tracks** in a single race: each box times its own lanes and PitWall combines them. Each box uses **its own port** (one box = one port).
- **DS-300 aggregator** — when an **aggregator device** bundles **several DS-300 boxes (2 to 4) over a single COM port**. PitWall separates the boxes by their frame id and numbers lanes consecutively (box 1 → 1–8, box 2 → 9–16, and so on up to **32 lanes** with 4 boxes). A **single start signal** launches all boxes at once.
- **BART (Policar)** — via **Bluetooth**. It supports **up to the maximum number of lanes that BART allows** (currently **32**). Beyond 8 lanes you need **several independent BART Masters** (e.g. `BART_TRACK1`, `BART_TRACK2`…), one per block of lanes: PitWall connects to each one separately and numbers lanes consecutively, just like the DS-300 aggregator.
- **TicTac (TicTacSlot "Lap counter" interface)** — via **USB**. PitWall detects it by itself. With this device **PitWall runs the race** from its buttons and the interface **switches track power on and off** (see *Running the race live*).
- **Arduino (PC Lap Counter protocol)** — via **COM port** (USB). For any device that works with PC Lap Counter in "Arduino" mode: a club Arduino, a USB sensor converter or a DS bridge without the box. The device only reports cars crossing the line, so **PitWall runs the race** (see *Running the race live*).
- **Phidget (InterfaceKit boards)** — via **USB**. The Phidget boards used with PC Lap Counter (**8/8/8**, **0/16/16**, **0/0/4** and **0/0/8**), with the same board and the same wiring, without installing the Phidgets library. As with the Arduino, **PitWall runs the race** (see *Running the race live*).

You can use any of these sources; for PitWall the flow of crossings is equivalent.

- The **home screen** has a header with the **«Go to…»** search (shortcut **⌘K** on Mac or **Ctrl K**): type part of the name of a section or a race; **Enter** opens the first result and **Esc** clears the search. Next to it, pills show the data source status (simulation or the real source —"DS-300 ×2", "DS-200", "BART", "TicTac", or combined such as "DS-300 + TicTac"—, connected or disconnected) and the server's **IP address**, for connecting phones and screens.
- When a **race is in progress**, its banner appears below: **heat X of Y**, round, the **time remaining** in the heat, the **heats** (the one being run already counts) and the **projected leader**, which is the same as in the live view's *Projected standings* and updates live. It has buttons to **Heat live**, **TV screen**, **Lap corrections** (for the heat in progress or the last one finished), **Sectors** (when a batch ends, if the fraction is set to manual), **Live stats**, **Driver shifts** (championships), **Tyres** (if the race has tyre sets), **Event log** and **Manage race**. With no race in progress, the banner shows the pole currently running or the **New race** / **Free practice** shortcuts. The home screen refreshes on its own when a race starts and when a heat starts, finishes or is paused.
- Below, the sections are laid out as **tiles**: **Competition** (Races, Sprint race, Endurance race, Free practice, Competition practice, Live stats, Results, Lap, Driver shifts, Tyre control…), **Catalog** (Drivers, Teams, Cars, Categories and Scenarios, with how many you have of each) and **System** (Settings, Database, Sync catalog, Ecosystem connection, Troubleshooting…). At the bottom, the **Recent races** table with their status, heats and direct action (Live, Results or Open). **Sprint race** and **Endurance race** open the new-race wizard with the type already selected. If an **access password** is set, the **Catalog** and **System** buttons show a **padlock** and ask for it when pressed; the rest of the home screen never needs it (see *Settings*).
- Each section opens in **its own window**: click it again and PitWall brings the window you already had open to the front (in the desktop app, even if it's minimised or you went back to the home screen from it). That way you can keep the live view, the TV and the stats open at the same time. Open windows are listed in the home screen's **bottom bar**, with **Bring** to put them in front and **✕** to close them. The **«Open links in: New window / This window»** («Abrir enlaces en») switch, in the header next to **Customise**, lets you open everything in the same window instead, and **Shift + click** opens a link right here without touching the switch.
- At the bottom right you always see the **link status** (green = connected; "Sin señal" / no signal = check the cable/port or the Bluetooth).
- **Text size**: in the bar at the top of the pages, the **A** / **A+** buttons make the text bigger for people who don't see well. The choice is remembered **in that browser**: each computer, tablet or phone that connects picks its own.

**Customising the home screen.** On the right of the header you'll find the **«Open links in»** («Abrir enlaces en») switch and the **Customise** («Personalizar») button, which opens a dialog to choose between **five home layouts**:

- **A + C · Command + launcher** («Mando con lanzador», default): search, race strip, tiles and windows bar.
- **A · Command centre** («Centro de mando»): big race strip, competition cards, catalog list and system.
- **B · Sidebar + dashboard** («Menú lateral + panel»): left menu, status cards and races table.
- **C · Compact launcher** («Lanzador compacto»): search, thin strip and tiles, with the windows bar below.
- **D · Command with sidebar** («Mando con menú lateral»): left menu with the big race strip and quick access.

The choice is **saved in PitWall itself**, not on the computer: you'll see the same layout in the desktop app and in any browser that connects. What is described above is the default layout; the others arrange the sections differently (not all of them include the «Go to…» search or the races table).

![img: 01b-home-personalizar.png]

**Basic / advanced mode.** In the same **Customise** dialog (or in **Settings → Preferences → "App mode"**) you choose how many shortcuts the home screen shows. **Basic** mode keeps just what a club needs: under Competition, **Free practice**, **Sprint race**, **Races** (with the number of races in progress) and **Results**; under Catalog, **Categories** and **Scenarios**; and under System, **Settings**, where you switch back to advanced. The **Recent races** table also appears in every layout, so you can open races you have already created with one tap. **Advanced** mode (the usual one) shows everything. The change is saved instantly without interrupting timing, and the live-race strip is the same in both modes.

**The race list** shows all your races with their status (pending / active / finished) and the New race (“+ Nueva carrera”) button.

![img: 02-races-list.png]

## 2. Scenarios, categories and catalogs (your library)

To avoid reconfiguring the same thing for every race, PitWall keeps **reusable templates** that you then pick when creating a race.

**Scenarios (saved tracks).** A **scenario** is a saved physical track: number of tracks and lanes (e.g. `8+8+8 = 24`), its **lane sequence** (rotation) and the **default minimum time**. Any race assigned to that scenario inherits everything automatically.

![img: op-escenarios.png]

When editing a scenario you define its name, the lane configuration, you drag the **rotation sequence** (with **DSC rests** if there are spare drivers), the **default minimum time** and, optionally, **minimum laps per category** (a different Pt for GT, Touring, Classics… on that same track).

![img: op-escenario-form.png]

**Lane colors.** On the scenario form, the **Lane colors** block has one swatch per lane. Tick **Use this circuit’s own colors** and click each swatch to pick its color, so the screen matches the colors painted on the track; **Copy global colors** starts from the general palette. Unticked, the scenario uses the global colors from **Settings → Preferences**. The colors show on every screen (live view, TV, panels, training, pole, heats and results), and the lane number turns black or white so it reads well on any color.

![img: op-escenario-colores.png]

**Categories.** Level/class groups (GT, Touring, Classics…) that serve to **override the minimum time (Pt) per category** in each scenario and to classify cars and drivers.

![img: op-categorias.png]

**Reusable catalogs (drivers, teams, cars).** Keep your **database** of participants and equipment to reuse it across races:
- **Drivers** — name and category; each driver can have their identification **QR**.
- **Teams** — name, color, country (with its flag; besides standard country flags there are hand-drawn flags for Catalunya and Euskadi), category (colored the same way as in the live view), car and members.
- **Cars** — make, model and category.

All of them can be **bulk-imported from CSV** (the CSV template (“Plantilla CSV”) and Import CSV (“Importar CSV”) buttons, with a preview of new entries vs. duplicates) and exported.

All three catalogs have a **search box** at the top: it filters as you type (for drivers, by category too) and tells you how many match out of the total. The **/** key takes you to the search box and **Esc** clears it; if you open a record to edit it and come back, the filter is still applied.

![img: op-catalogo-pilotos.png]

![img: op-qr-pilotos.png]

![img: op-catalogo-equipos.png]

> With Export QR (“Exportar QR”) you print the QR cards for all drivers (for the scan-based driver change in endurance — see *Driver shift control*). The team catalog has its own Export QR, handing out those same cards **grouped by team** (with the team name and category as a header), marking empty teams "no drivers" and members with no linked club driver yet "⚠ no profile".

![img: op-qr-equipos.png]

> **Sync catalog with pending races.** If you change a team's **drivers** or **country** in the catalog *after* creating a race, those changes don't reach the race that's already set up on their own. From **System → Sync catalog** (“Sistema → Sincronizar catálogo”, on the home screen) —or the **“Actualizar desde catálogo”** (Update from catalog) shortcut in the **⋯** menu of the race sheet, which only shows if the race is a candidate— you push them into every race that **hasn't started any heat yet**, without going through "Edit batch". PitWall matches teams **by name**, makes each race's roster **identical to the catalog** (adds and removes drivers until they match — an "exact mirror") and updates the country; before applying it shows you a **summary of the changes**, with a checkbox per race. It doesn't touch the grid or add/remove teams, and only acts on **team-format** races. **Category** isn't synced: it keeps being read live from the catalog, except the one noted in the race itself (see *Batches, participants and rotation*).

## 3. Creating a race
![img: 03-wizard-step1.png]

Press **Sprint race** or **Endurance race** on the home screen, or **+ New race** in the race list, and follow the wizard.

- **Type**: if you come in through **Sprint race** or **Endurance race** it is not asked: the title already reads **New sprint race** or **New endurance race**, and the **Switch to endurance** / **Switch to sprint** link changes it. From **+ New race** you pick it with two cards:
  - *Sprint* → a **quick race**, of **drivers or teams**.
  - *Endurance* → an **endurance race** (by teams), which adds the **control of how much each driver of the team has run** (see *Driver shift control*).
- **What is the race called?** The name of the race.
- **Which track is it raced on?** If the timing box already has a circuit assigned in **Settings**, **it comes filled in**: you see it in one line (e.g. "EL SOT · 6 lanes · minimum lap 6.00 s") with a note saying it is the box's circuit from Settings, and a **Change track** button in case you race on another one today. If not, pick a saved circuit and it is summed up in one line the same way. With **— Configure manually —** you get the **number of circuits**, the **lanes** of each one (e.g. 8+8+6 = 3 DS boxes) and the **minimum lap (Pt)**: below that time, a crossing is considered a **ghost** (bounce/double read) and doesn't count. If the circuit has times per category, **Category** also appears.
- **Is there a pole (qualifying) before the race?** **No pole** (lanes are assigned when you create the batch) or **With pole** (the fastest picks a lane first).
- **Advanced options** (folded, because usually there is nothing to change; they open by themselves if they already hold something):
  - **Category and car (optional)**: two switches, **Category / cup** and **Car**, to note for each team or driver the cup they race in and the car they use (see *Batches, participants and rotation*). They are **off** by default: with them off nothing changes. The category is shown next to the name in the live view; with the switches on, category and car also appear as columns next to the name in the **results Excel**.
  - **Endurance rules** (endurance only): **min** and **max per driver** (in minutes), **max stints**, **tyres** (in pairs per team) and **No changes at the end** (the last seconds of each heat, when drivers can't be changed). Whatever you leave blank is not checked.
  - **Laps through the lanes**: **Passes** is how many times the **entire lane sequence** is run (2 passes = the full rotation is run twice, double the heats). **Repeat lane** is how many **consecutive heats** each lane is run, adding up the laps, to compare each repetition.

A **fixed bar at the bottom** sums up your choices next to the **Next** button. Before moving on, PitWall checks that the race has a **name** and a **type** and that each circuit has **between 2 and 8 lanes**, and points out what is missing. In the following steps, **Back** takes you back **without losing what you had filled in**.

**Is everything right?** The **Check** step tells you the race in sentences, so you can read it calmly before creating it: “You are about to create *Autumn Cup*, a sprint race, each driver on their own”, “It runs at EL SOT: 6 lanes”, “Laps under 6.00 s do not count”, whether there is a pole and the lane-change order in each round. Each line has its **Change** button (“Cambiar”), which takes you back to where it is fixed. **It only appears with a pole or with a hand-configured circuit**: with no pole and a circuit chosen, the **Create race and sign up participants** button (“Crear carrera y apuntar participantes”) creates the race straight away. Round duration and format are no longer shown: the timing box sets each round’s time.

**From the race to the participants.** The step bar at the top shows where you are and **only lists the steps that apply**: **The race · Sign up participants** (with a pole or a hand-configured circuit, **Check** is added; with a hand-configured circuit also **Sequence**; with a pole, **Participants**). With no pole, **Create race and sign up participants** creates the race and takes you **straight to the batches** (see *Batches, participants and rotation*). With a pole, the button is **Next: pole participants** (“Siguiente: participantes de la pole”) and when finished you return to the race page, from where the pole is run (see *Pole (qualifying)*).

> **Passes** and **repeat lane** only change how the heats are generated; totals are summed per participant.

> Do you manage the championship with **PitWall Control**? You don't have to type the teams and rotation again: you can **import the whole event** from Control (see *Importing a batch from PitWall Control*).

## 4. Importing a batch from PitWall Control
![img: op-import-tanda.png]

If you organize the championship with **PitWall Control** (the season manager), you can set up the event there —teams, cups, lanes and rotation— and pass it to PitWall **without typing anything again**. PitWall **auto-creates the race** from what it receives.

Go into **Races → Import batch**. There are **two ways** to bring the event over:

- **JSON file** — in Control you press **Export batch (JSON)** and save the file; in PitWall you **upload** it on the import screen.
- **Over the network (WiFi/LAN)** — in Control you press **Send to PitWall**: Control **discovers** your PitWall on the local network (or you enter the **IP** by hand) and asks for a **pairing PIN**. That PIN is the one shown by PitWall's **Import batch** screen — type it into Control to authorize the send.

**What PitWall creates.** Each **heat** of the Control event becomes a **batch**, with each team placed in its **starting lane**. The **rests** (`D1`, `D2`…) are placed and rotated like in any rotation (see *Batches, participants and rotation*).

**With pole.** If the event has pole (the **This race has pole** switch in Control; when exporting to a file it asks you), Control **does not send the lane order**. On PitWall's import screen tick **This race has pole**: PitWall creates the race with the **pole session** (all teams) and the grid is decided **after running the pole** (see *Pole*).

> Right after importing you can **edit the race** to assign it your club's **scenario** (and inherit its lanes, sequence and minimum time) — see *Editing race, batches and heats*.

> **Requirement:** for the network send, PitWall and PitWall Control must be on the **same** LAN/WiFi network. The pairing PIN is shown in PitWall's **Import batch**. The other half of the bridge —**bringing the results** back to Control— is explained in the *PitWall Control manual*.

> **Ecosystem connection.** The whole network bridge with PitWall Control —sending batches and bringing back results— can be **allowed or blocked** all at once from **System → Ecosystem connection**, on the home screen. It's **enabled** by default; turn it off and any PitWall Control on the network gets rejected (even with the right PIN) until you switch it back on. You can also check the pairing PIN there.

## 5. Batches, participants and rotation
![img: 34-tanda.png]

A **batch** groups the participants and their **lane rotation** per heat. When you add the **teams/drivers**, PitWall automatically generates all the **heats**.

**All the batches on one screen.** When you create the race, the screen asks **“How many batches does the race have?”** (“¿Cuántas tandas tiene la carrera?”): choose the number with **−** and **+** and you get **one card per batch**. Sign everyone up and a single **Create the batches** button (“Crear las tandas”) saves **all or none** (an empty batch is an error and nothing is created). If you remove a batch that already has drivers, PitWall **asks first**. In a race whose batches already exist, adding or editing is still **one at a time**, on the same screen. There are **two ways to sign people up**, chosen in **Settings → Preferences → “How participants are entered in a batch”**:

- **Type in the lane** (default): each lane is a field; as you type, drivers or teams from the catalogue appear, **Sign up as new** creates a new one and, if they already race in another batch, it warns “Also in batch N (allowed)”. Tapping an empty lane shows the **“From the catalogue”** list with the ones not yet in any batch: pick one with a tap and it comes in with its drivers; as you type it filters from the first letter. With the keyboard: **down arrow + Enter** picks and **Esc** closes the list.
- **Drag drivers**: a list on the left; **drag** each participant to any lane of any batch (if it is occupied they **swap**) or **tap it and then tap the lane**. It includes **Fill at random**, **Clear** and **Add batch**.

![img: 34b-tandas-arrastrar.png]

![img: op-prefs-tanda-modo.png]

In teams, **Details** on each lane opens the members; if the race uses category and car, they are entered there too.

- **Fill at random** (in *Drag drivers*) spreads the participants already placed randomly across the lanes; **Clear** removes them all to start over.
- A **new team** created from the batch itself goes straight into the first free slot.
- Teams that already race in **another batch** of the race carry the label **Already in round N**. It is only a warning: you can still sign them up (for example, the same teams in two practice sessions; see *Repeated names*).

**This is how the heats look.** At the bottom of the form (in team and driver batches), a table shows the heats before you save: one row per heat and one column per lane, with the name of whoever runs in each. The **Resting** column says who rests in each heat, and lanes the batch doesn't use show **Not used**. Above it, a summary: "12 heats. In each heat 2 rest. Lanes 7, 8 are not used.". It updates instantly as you place or remove participants and when you change the empty-lane option, and it comes from the same calculation as the heats that are saved: what you see is what is raced. With many heats only the first 60 are shown.

**Several batches in a row.** You no longer need to create a batch and come back: with the **−/+** counter on the batches screen you build all of the race’s batches in one go and save them with **Create the batches**. Afterwards, **Add batch** (in *Drag drivers*) or the add-batch button on the race page adds another.

**Category and car (optional).** If the race has them on (see *Creating a race*), when signing up the participants —in the wizard's participants step (races with pole) and on the **new batch** screen— each team or driver gets two **free-text** fields: their **category/cup** and their **car**. Both are **optional** (they can be left blank) and, when you sign up a **team from the catalog**, its data is copied as a starting point. Later they can be **edited from the batch** —including in the **rename-only mode** of a batch with heats already run—: they are applied when you save and they don't touch the rotation. The **category** is shown next to the name in the live view and, in the results Excel, category and car come out as columns.

**How rotation works.** Each participant keeps changing lanes from heat to heat following the configured sequence (e.g. `1, 3, 5, 6, 4, 2`). This way everyone goes through every lane and conditions are evened out.

- *Example (6 lanes, 6 drivers):* in heat 1 driver A runs lane 1; in heat 2, lane 3; in heat 3, lane 5… until completing the loop through all lanes.

**Rotation your way.** PitWall proposes a balanced rotation automatically, but **you can manage it however you like**: reorder the **lane sequence** by hand (by dragging) to decide exactly which lane each participant runs in each heat.

**Rests.** If there are **more participants than lanes**, the sequence includes gaps (`0` / `DSC`) that are **rests**: in that heat that participant does not run. PitWall spreads them out evenly, but **you can also place them wherever you want** within the rotation (drag them to the position you prefer).

**Empty lanes (fewer participants than lanes).** You don't have to fill every lane: you can create a batch with **fewer participants than lanes** (**one** is enough). The free lanes stay empty, with **no ghost car** showing up in laps or standings, and they don't have to be the last ones: on the batch's lane board leave **any lane you like** empty (e.g. 8 lanes without 1 and 8) and the 1st heat will keep that placement. At the bottom of the form, **Empty lanes** shows the chosen option; press **Change** to pick another:
- **Use every lane** (default): the gap **moves heat by heat** and everyone ends up running on every lane, so the track stays just as fair as with a full grid.
- **Skip the empty lanes**: the lanes you leave without a participant **are not used for the whole batch**; the rotation only goes through the occupied ones.
- **Skip the last empty lanes**: the free lanes **at the end** are never used (the behaviour of earlier versions); a gap left **in the middle** does rotate.

**With passes / repeat lane:**
- *2 passes* → the whole sequence repeats: `1,3,5,6,4,2, 1,3,5,6,4,2`.
- *Repeat lane 2* → each lane, two consecutive heats: `1,1,3,3,5,5,6,6,4,4,2,2`.

**Repeated names.** When you create or edit a batch, PitWall checks the names (ignoring upper/lower case, accents and extra spaces). If a driver or team appears **twice in the same batch**, it will not let you save, because there would be no way to tell who is who: change or remove the repeat. If they are already in **another batch of the race**, it warns you with the list of names and batches and lets you choose between **Review** and **Save anyway**, because sometimes that is right (for example, the same teams in two practice sessions).

## 6. Editing race, batches and heats

After creating a race you can tweak it:
- **Edit race** — change the **name** and, **as long as there are no laps recorded**, the **scenario**. You can **assign** a scenario to a race that didn't have one, **change** it for another or **remove** it. When you **assign** a scenario, the race inherits its **lanes**, its rotation **sequence** and its **minimum time** (and the minimum laps per **category**, if it has them), and PitWall **regenerates the pending batches** with that configuration; when you **remove** it, the race switches to **manual mode** keeping the configuration it had. If there are already laps, the scenario is **locked** (so as not to break the data).

![img: op-edit-carrera.png]

> Typical case: you **import a batch from PitWall Control** (which arrives in manual mode) and then **edit it to assign your club's scenario**, so it inherits your track's lanes, sequence and minimum time.

- **Endurance rules (driver shifts and tyres)** — in an **endurance** race, and **as long as no heat has been run yet**, Edit race also lets you adjust the **driver-shift rules** (minimum and maximum per driver, maximum number of stints and the end-of-heat lockout) and the **tyres per team** (the allowance the tyre control starts from) — the same fields you set in the wizard when creating the race. So you can fix a number without rebuilding the whole race. As soon as the **first heat** runs, those fields are **locked** (dimmed, with a padlock 🔒) so as not to unbalance what has already been run; the **name** and the **scenario** keep their usual rules. If you set a **maximum per driver lower than the minimum**, PitWall warns you.

- **Category and car (optional)** — the wizard's two switches (**Category / cup** and **Car**) can be **turned on or off at any time**, including with the race running: they only change what is noted, shown and exported per participant, never the timing or the schedule. When you **turn them off**, the data already noted is **not deleted**: turn them back on and it reappears.

- **Edit batch** — change the **names** of the participants and, if the batch hasn't started yet, its composition. If it already has heats started, it enters **rename-only mode** (no participants added or removed, so as not to unbalance the rotation). When the heats are rebuilt, each participant **keeps their lanes from the 1st heat**, gaps included.

![img: op-edit-tanda.png]

> If all you want is to carry the **driver or country** changes made in the team catalog into a race that **hasn't started yet**, you don't need to touch "Edit batch": use **System → Sync catalog** (see *Scenarios, categories and catalogs*). For a race that has already run a heat, "Edit batch" in **rename-only mode** is the only way.

- **Edit heat** — change **who runs in each lane** in a specific heat, without regenerating the whole batch (useful if a team doesn't show up or there's a last-minute change).

## 7. Pole (pre-race qualifying)
![img: 44-pole-setup.png]

The **pole** is a qualifying lap **before** the race to decide the starting order. It's optional; it's enabled when creating the race (**Pole**) and it's launched from the race page → Set up Pole Position (“Configurar Pole Position”).

- **Participants**: everyone entered appears in a **numbered grid** (1, 2, 3…) that resizes itself to the screen width and fills by columns —matching the track groups C1/C2/C3—. That order is the order in which they'll go out to do their lap; you can **drag** any participant by hand to change it, or hit 🎲 Random (“🎲 Aleatorio”) to shuffle the whole thing.
- **Pole lane**: **everyone** does their qualifying lap on the **same lane** (so it's comparable). Pick it with **−/+** or with 🎲 Random (“🎲 Aleatorio”).
- **Automatic driver advance**: a toggle next to Skip 1st crossing (“Omitir 1er cruce”). With it on, when a driver's attempt ends the Next driver (“Siguiente piloto”) button counts down 3 seconds and advances on its own, without waiting for a manual click. It's a preference of the control desk (saved in the browser itself), not of the race.
- Press Start Pole (“Empezar Pole”): each participant enters in turn, does their lap and PitWall records their best time. In timing you can enable Skip 1st crossing (“Omitir 1er cruce”) (out-lap) so the launch lap isn't counted.
- **Announce times**: a toggle in the top bar of the timing screen, next to Skip 1st crossing (out-lap) and Automatic driver advance. PitWall calls out every lap of the driver on track: “New pole, 11.85” if it beats the current pole, “Best lap, 11.90” if it improves their own without beating the pole and, otherwise, just the time (“11.94”). It's **on** by default and each browser remembers its choice: guests following the pole from another device have it too, and each one can mute their own. The voice speaks the page's language.
- **Pole with BART, TicTac, Arduino, Phidget or simulation**: pole used to start only with the GO from a DS box. Now, with these sources, the pole screen shows **"Press GO to start"** and the **GO** (same 3-second start light), **PAUSE** and **RESUME** buttons. The pole **ends by itself when time runs out** and saves the best lap; **Stop**, **Skip** and **Next driver** work as usual. With TicTac, the start light and the power cut are handled by the interface, just like in heats. With a DS box nothing changes and the new buttons don't appear.
- No-show (“No se presenta”): if the participant whose turn it is doesn't show up on track, the No-show button skips them. The first time it sends them to the **end of the queue** —they'll get another chance when their turn comes round again—; if they get skipped a second time without having run in between, they're marked **absent** for good. No-shows don't compete for pole with a synthetic 0.00 as if it were the fastest lap: they appear separately, in their own block, both in the live standings and in the final results.

![img: 44b-pole-timing.png]

**Pole results.** When it finishes, Pole Results (“Resultados Pole”) appears with the **final classification** (from fastest to slowest, with the gap to the leader and the **fastest lap**). From here you can ✏️ Edit times (“✏️ Editar tiempos”) if there was an error, or continue with 🚦 Assign starting lanes (“🚦 Asignar carriles de salida”).

![img: 46-pole-results.png]

**Assigning lanes after the pole.** The pole doesn't distribute lanes automatically: it opens the Lane choice (“Elección de carril”) screen, where each participant **chooses** their lane **in classification order** — the **poleman** (the fastest) chooses first, then the 2nd, and so on. It's the classic "the fastest one picks lane".

![img: 47-pole-lanes.png]

- The Choosing now (“Eligiendo ahora”) banner indicates whose turn it is; on the left you see the **choosing order** (the classification) and on the right the **available lanes** (with their color).
- Each one presses the lane they want; that lane disappears from the available ones and the turn passes to the next.
- **If there are more participants than lanes**, 💤 Rest (“💤 Descanso”) gaps appear: whoever picks a rest **doesn't run heat 1** and **enters the rotation from heat 2**.
- When everyone has chosen, press 🏁 Create First Batch (“🏁 Crear Primera Tanda”): PitWall creates the batch and generates all the heats with that grid as the starting point (the choosing order defines the initial position in the lane rotation). From there, the race rotates the lanes heat to heat as always (see *Batches and rotation*).

> The pole doesn't score in the race: it only decides **who picks lane first** and, with that, the starting grid of the first heat.

**Guests can now follow the pole live.** The pole's timing board —previously only visible to whoever was running it— is now reachable with no IP restriction from **Live stats**, and a new card appears on the guest home while a pole is under way. It's **read-only**: the controls (start/stop/next driver) are hidden, and you see in real time who's on track, the starting order and the provisional classification.

## 8. PitWall Lap — for the teams
![img: 43-lap-pins.png]

Teams can follow their race from the phone **two ways**, not mutually exclusive: the **web view with PIN** (nothing to install, read-only) or the **native PitWall Lap app** (installed on the phone, with voice and live tyre strategy).

**It already works during the pole itself, not just after it's over.** Teams (with their PIN) are created as soon as the race wizard is confirmed, instead of waiting for lanes to be assigned at the end of the pole. So each team's panel tells them if it's their turn now, with a live timer for their attempt, their laps and their best time, with the voice calling out every lap just like in the race; once the pole ends, the panel switches on its own to showing their result (position and time).

**Web view with PIN.**
- Go into **PitWall Lap · PINs** (“PitWall Lap · PINs”) of the race. You'll see the address teams open on the mobile (e.g. `http://<server-IP>:3000/lap/<id>`) and the **TEAM → PIN** table.
- Give each team **their PIN**. When they open the address and enter it, they go straight into their panel: projected position, gap to the leader, laps, average and pit-stops, voice included — read-only, and only for **endurance** races (the full detail is in the *Statistics manual*, section *PitWall Lap: your race on the phone*).
- New (“Nuevo”) regenerates a team's PIN (in case it was leaked or they want to change it).
- **Access PIN — On / Off** (“PIN de acceso — Activado / Desactivado”). On the same PINs sheet, a toggle lets you **drop the PIN** for this race. With the PIN **off**, each team gets into its timing panel just by **picking itself from the list**, typing nothing (handy at internal events where the PIN is a nuisance). The PINs are **kept** in case you turn it back on. It's a **per-race** setting and it also travels to the BART slave timer when the race is synced (Race Link).
- **Rival tracking.** In its panel, each team can follow **up to 5 rivals** and compare, lane by lane, laps, fastest lap and averages (finished heats only). The list is saved per team, so every phone in the pit box shares it. Details in the *Statistics manual*, *PitWall Lap* section.

> The phones must be on the **same network** as the computer acting as server. Use the computer's IP, not `localhost`, when they open it from the phone. If you want teams to follow the race **from outside the venue** (over the internet), see *Public tracking over the internet*.

**Native PitWall Lap app (iOS/Android).** This is the full route: the driver installs the app on their phone and, on opening it, picks the source (**PitWall** or the **TicTac Slot** timer standalone, with no server behind it) and the app **discovers the server on its own** on the local network within a few seconds — no URL or PIN to hand out. If auto-discovery fails, the IP is entered by hand once and the app remembers it for next time. If the server has several active races or batches, it lets you choose; then the driver picks their **name/team** from the list to enter their panel.

It shares live timing and voice with the web view (laps, position changes, half-heat, time warnings and, in advanced mode, every N minutes: **heat average**, **race average** —across all your heats—, gaps and "average to catch up"), and on top of that offers:

- **A race screen built for a quick glance**: your last lap in big type, in **purple** if it's your best lap, **green** if you're within 2 % of it and **amber** if you're slower, with the difference underneath (`+0.23 vs mejor`); your position and the gaps with the name of the rival ahead and behind. If race control **pauses**, **stops (STOP)** or ends the heat, the app shows it and the voice announces it; when it ends, it tells you your next heat and lane. The voice settings stay folded away while you drive, with the master switch always at hand.
- **Live tyre strategy** (endurance races, with a driver selected): recommends when to change — by real pace degradation, or on a **scheduled** basis by remaining laps/sets when the tyre isn't losing pace — with position-based advice and modelling of the tyre wear of the rivals ahead and behind. If the race is running the **server tyre control** (see *Endurance tyre control*) and the team matches by name, the allotment and the changes are driven by **PitWall Manager**: the app shows them live (sets available, last change) with no manual buttons. Without server control, the driver keeps count by hand (sets, mandatory changes, pit-stop cost) and confirms it themselves with **Cambié gomas** ("I changed tyres").
- **Pole**: its own screen to follow your qualifying lap, the gap to pole and the final classification, if the race has one.
- **History and Training**: past races (even ones you didn't follow live) and a free-training mode that records your practice runs (laps, best, average) on the phone itself, with a chart and comparison between them.

> The app doesn't use a PIN: anyone on the **same local network** who discovers the server can pick any team from the list. For controlled access or from outside the venue, use the web view with PIN — the app always needs the local network, whether or not you publish the *Public tracking over the internet* tunnel.

**Full app manual.** Every PitWall Lap screen — menu, Lap, calendar with Excel import, competition practice, results and settings — is explained in the [PitWall Lap manual](manual-lap.en.html).

## 9. Running the race live
![img: 20-live-timing.png]

From the race page:

1. **Arm the heat** (▶). It stays ready waiting for the **GO** from the box.
2. **GO**: when the start is given at the box, the **lights** appear and the timer starts. Each track has its own clock (C1/C2/C3).
3. During the heat you see per lane: **total laps**, **last**, **average**, **best**, and at the top the **fastest lap** banner.
4. **Pause / Resume / Stop** the heat when needed.
5. When it ends (flag or time out), the heat closes and the **next one** is prepared.
6. When all the heats of a batch are done, the race stops there and the GO goes back to **training**: the **next batch** starts when you press **▶ Round N** (see *Who gets the box GO*, below). With the fraction set to manual, when the batch ends a **Sectors** button appears to enter each participant's final sector (see *Lap by lap and corrections*).

**The race sheet stays reachable with a heat running.** Opening a race that has a heat in progress no longer takes you straight to the live screen: you see its **sheet** (status, projected classification, batches…) with a **"Manga N"** (Heat N) link to jump to the live screen whenever you want. When you **give the GO** from the sheet, the screen does jump to live on its own, and you still can't start a second heat while another is running.

**Changing a race's status.** On the race sheet, next to the status label, the **Change status** («Cambiar estado») button offers **Pending** («Pendiente», not started yet), **Active** («En curso», shown on the home screen and can receive the GO) and **Completed** («Completada», moves to results). Use it, for instance, to reopen a race closed by mistake or to park one you won't run yet. It can't be changed while a **heat of that race is running**. If you set a race to **Active** while another one is already active, PitWall warns you: it's best to keep only one. Being active is not enough to get the GO: see the next part.

![img: 06b-race-status.png]

**Who gets the box GO.** The same GO can start a race heat or training, and PitWall decides with **a single rule**, the same for the race, training and the desktop app. **The GO belongs to training**, unless:

- a **race has asked for it**: opening, on the track computer, the **live view of the heat that's up next**, pressing **▶ Round N**, **Repeat** on a heat, or pressing **Take back the GO** in the live view's banner;
- a **batch is half-run** (between two heats of the same batch; also after restarting PitWall);
- a **pole** is running.

For the race to start, there must also be a **live view open on the track computer**, as always. If the race can't start, the GO goes to training: **no GO is lost any more**.

- **When a batch ends, the GO goes back to training on its own**, even if the live view was left open. To continue the race, press **▶ Round N** (also after restarting PitWall).
- **Looking at a race sheet no longer prepares the race**: you can check it without leaving training without the GO.
- **Amber banner in the live view.** On the track computer, if the race still has something to run and the GO isn't its own, the live view says so: “Training has the GO: this live view will not start the race”, with a **Take back the GO** button. When a batch has just ended it says “To continue the race, press ▶ Round N”, with no button. If a pole or another race has the GO, it says that too.

![img: 20c-live-go-franja.png]

> **Example: a race over two nights.** You set up the race days in advance and keep training: the GO belongs to training. On Thursday you open the live view of heat 1 on the track computer and run batches 1 and 2. When batch 2 ends the GO goes back to training, even with the live view still open, and you can train. On Friday, even if you restarted PitWall and trained first, you press **▶ Round 3** and the race carries on where it stopped.

**What the GO starts, case by case.** A race with **2 batches**: batch 1 is run on Thursday and batch 2 on Friday. Unless stated otherwise, a live view is open on the track computer. These cases were checked with the DS-300 emulator:

| Situation | The GO starts… |
|---|---|
| 1. Race set up; someone looks at its race sheet | Training |
| 2. A live view left open by mistake, without opening the one for the heat that's up next | Training |
| 3. They open the live view of heat 1 and then enter training | Training |
| 4. They go back to the live view of heat 1 | Heat 1 |
| 5. Batch half-run, even if someone enters training | Heat 2 |
| 6. End of batch with the live view left open | Training |
| 7. Friday, after restarting PitWall, with the live view open | Training |
| 8. They press “Take back the GO” without pressing “▶ Round 2” | Training |
| 9. After pressing “▶ Round 2” | Heat 1 of batch 2 |

**Choosing the view.** With the View (“Vista”) button you pick one of three views: *Horizontal rows* (one row per lane), *Cards with details* (one card per lane, readable from a distance) and *Fixed lane cards* (see below). The old *Compact grid* no longer exists: if you had it selected, the cards open instead.

**Fixed lane cards.** The cards with all their data, but with **each lane always in the same place**: with the rotation, the name on each card changes, not its position, so lane 3 always sits in the same spot on screen. On the right are the **Heat standings** (laps, best lap and gap to the leader) and, below them, the overall standings. Whoever is resting in that heat appears on a single line under the heat standings.

**The cards.** The **last lap** is shown large with the **total laps** beside it and, below, best lap, average, Gap V and laps in the heat; the figures resize to fit each card, whether there are 6, 24 or 40 teams. The last lap turns **purple with “RACE RECORD”** if it is the fastest lap of the race and **blue with “PIT”** if it included a stop. Each card shows the **driver at the wheel** with a **bar of the time they have driven** against the per-driver maximum (**amber** from 85 %, **red** once over it); if a lane has not checked in, you will see **“NO DRIVER”** while the heat is running. It also flags exits, **pit stops** (“PIT 2”) and **tyre sets** used out of the total (“4/12”).

**Rows in two columns.** When the teams do not fit in one column, the rows view splits into **two columns**, each with its own header, so you see **everyone at once** (up to 40 on a 1080p screen). In races with driver shifts, each row shows the **driver under the team**.

**The category, next to the name.** If the race has **Category / cup** on (see *Creating a race*), each participant shows their category next to their name on the cards, the rows, the standings, the TV, the best laps and the live stats. In **sprint races** (of drivers) there used to be none and now each driver's is shown too. The **car** is not shown in the live view: it appears in the **Le Mans** view and in the results Excel.

**Live view order.** In **Settings → Preferences → Live view order** you choose how cards and rows are sorted: by **projected standings** (recommended) or by **actual laps** (on equal laps, the same tie-break as the projected standings and the results: manually corrected fraction, who crossed first, fraction of the last heat). With actual laps, Gap V is not shown. The projected standings side panel does not change.

**Projected standings alongside.** In both views, the button with the **side panel** icon (next to **View**) opens or closes the **projected standings docked to the right** of the rows, like in TicTac: **#**, participant, **Proj. laps** (“V. Proy.”, estimated laps), **Total** (actual laps) and **Average**. PitWall remembers whether you left it open for each race. The view and this panel are remembered **per window**: with two screens you can have rows on one and cards on the other, and each keeps its own when the next heat starts. By default the panel uses **automatic width** (just enough to read full names, at most 40% of the screen) and adjusts the font so everyone fits; if they don't, it pages every 20 s. **Dragging its edge** lets you choose the width yourself (with spare room, **Gap V** and the trend also appear), and **double-clicking the edge** returns to automatic. The rows adapt their font to the remaining space: the driver's name takes priority and, in very narrow windows, Gap V is hidden first, then VLT and then LAST. In the cards view, with the panel open the cards drop best lap, average and Gap V (they are already in the standings) and keep the laps in the heat under the total.

![img: 20b-live-panel-estimada.png]

**Fixed room or TV screens.** By adding parameters to the live view address, that screen always starts the same way without changing what is saved: `?side=standings` (panel open) or `?side=none` (closed), and `?view=1` or `?view=3` (*Horizontal rows* or *Cards with details*; an old link with `?view=2` also opens the cards). They can be combined: `?view=1&side=standings`. `?view=4` opens the *Fixed lane cards*.

**Distance to the leader and provisional estimate.** On the classification screens (**Le Mans** and **live stats**) the distance to the leader is given **with the fraction** and its equivalent **in seconds** —*"a 2,8 v (35,5\")"*, i.e. 2.8 laps behind, worth 35.5 seconds—, not rounded to whole laps. And if an estimate carries an **orange asterisk**, that team is still in its **first heat** without having gone past **60 %** of it: its reference isn't locked in yet and the figure can still move. It's all explained in detail in the *Statistics manual*.

**The flag lap is timed.** Each car's last crossing of the line comes a moment after the flag falls, so PitWall keeps waiting for that crossing during the seconds set in **"Wait for crossings after the end"** (**Settings → Preferences**; 1.5 s by default and **0 disables it**): if it arrives, the flag lap is saved with its **real time**, and in the **race events log** you'll see whether it was **timed** or **restored**. If the crossing doesn't arrive, PitWall restores the lap using the lane's **average** so that no lap is lost. That lap is also the one that decides the tie when laps are level: if two cars finish in the **same heat**, the one who **crossed the line first** goes ahead; if not, the **fraction** of the last heat decides. The *Statistics manual* explains it in detail.

**When PitWall runs the race (TicTac, Arduino, Phidget, BART and simulation).** With **TicTac, Arduino, Phidget, BART or simulation** PitWall runs the heat, and the **live** screen and **practice** show the **GO**, **PAUSE / RESUME** and **STOP** buttons. With a DS box they don't appear: the box is in charge.

- **GO**: starts the **3-second start light** and launches the heat with its duration. With **TicTac**, PitWall sends the order to the interface: the **start light is run by the device itself** (the one on screen follows it) and, when it turns green, it **powers the track** and the heat starts. On GO **every lane starts from zero**: the first crossing counts as the **start lap**.
- **PAUSE / RESUME**: freezes **PitWall's clock** and **crossings during the pause are ignored**. With **TicTac**, the interface also **cuts track power** on pause and **restores it** on resume (the live screen waits a moment for the device to confirm the pause), and the stopped time is not added to the lap split by the pause.
- **STOP**: stops the heat; with **TicTac** it also **cuts track power**.
- **Finish with TicTac**: the **end of time is given by the device**, which **cuts track power**, and PitWall closes the heat **exactly when time runs out**. The **flag lap** counts if the crossing falls within the **"Wait for crossings after the end"** window in **Settings → Preferences** (1.5 s by default, up to 10 s), just like with other devices. A car that is halfway round a lap when time runs out and crosses outside that window **does not add that lap**; raising the window softens this.
- **TicTac in practice and pole**: the buttons work the same in **practice** (free and competition) and in the **pole**. Since the interface always needs a time, **free practice with no time limit** is sent to it as a long session (9 h) and is ended with **STOP**.
- **If the interface doesn't answer**: if the device doesn't respond to an order (or isn't connected), PitWall carries on as before, with **its own 3-second start light and its own clock**, so the heat isn't lost. In that case track power has to be switched on and off by hand.
- **Arduino (PC Lap Counter protocol)**: PitWall handles the 3 s start lights, the clock and the finish, and closes the heat **right when time runs out** (resuming also uses the start lights). If the device has **lights or relays**, PitWall sends it the start lights (the 5 lights one by one and the GO light on green) and **switches track power on and off**: on at green, off on pause, stop and finish, with the STOP light. If it has **buttons**, they start, pause, resume and stop just like the on-screen ones. It works the same in practice, pole and warm-up.
- **Phidget (InterfaceKit boards)**: it works just like the Arduino. PitWall handles the 3 s start lights and the finish, and the board turns on the lights and switches track power through the outputs you choose in Settings. The inputs you set as track buttons start, pause, resume, finish and switch the power.
- **Yellow flag (Arduino and Phidget)**: with the **Yellow** button on the live screen (next to PAUSE) or the device's button (`[BT09]` on the Arduino, "Yellow flag" on the Phidget), the heat **pauses**, track power is cut and the STOP light and the **yellow light** (the "pace car" one) turn on, as in PC Lap Counter. Clear it with **Clear yellow** or the same device button: 3 s start lights and the heat goes on, as when resuming.

**Switching batch, repeating a heat and finishing.** From the live screen itself you have shortcuts without leaving the screen:
- **Next batch** — when a batch's heats are done, it moves straight to the next.
- **Repeat heat** — if a heat was called bad (false start, incident), you launch it again with the same participants and lanes.
- **Finish race** — closes the race (the "flag"): the classification is frozen and the summary is generated for results and for the mobiles (PitWall Lap).

> "No timing signal" warning: while it's showing, laps are **not recorded**. Check the connection before giving the GO.

## 10. Race events

The **🗒️ Race events** (“🗒️ Sucesos”) page —reachable from the race page and with a button in the live screen's header— shows, heat by heat, everything that happens during the session in an easy-to-read format: **GO** (including when it's given on several boxes separately, track by track), **pause and resume** per track, **end of heat**, **cancellation**, **recovery after a cut**, **ghost/ignored laps** and their **reassignment** to the right lane, **retroactive exits**, **flag laps** (timed with their real time or restored at the average) and **driver check-ins** (QR, on-the-fly change or manual correction).

Heats are shown **collapsed by default** —only the one under way appears open— and expand with a click on their header. A checkbox lets you **hide routine driver check-ins** before the GO when only the rest of the events matter.

> While the heat is running, the page keeps **adding new events as they happen**, without reloading. It's the way to reconstruct, after a race, what happened and when, without relying on memory.

## 11. Driver shift control (championships)

In **team championship** races you can enforce rules for sharing the wheel among a team's drivers. They are defined when creating the race:
- **Minimum / maximum time per driver** — each driver must run at least X and at most Y.
- **Lock after a change** — a minimum time before changing driver again.
- **Maximum number of shifts per driver**.

**Driver changes** are recorded by scanning the **driver's QR** (or entering their code) when they come onto the track. From the live screen you open **Shift control**, which shows the **current driver per lane**, the **accumulated time** of each one (warning if they break a rule) and the **shift history**; if a change was recorded wrong, you can **correct the time** of the shift.

> **The scanner camera on phones and tablets (local HTTPS).** The QR scanner uses the camera, and the browser only allows it on **localhost** (the operator's computer) or over **HTTPS**. A phone or tablet reaching PitWall through the network IP (192.168.x.x) will find the camera blocked, with the message *"Camera needs HTTPS or localhost"*. To scan from those devices, enable **Settings → Local HTTPS (QR scanner camera)**: PitWall opens a separate secure port (**3443** by default) without changing anything about normal operation, and the server must be **restarted** once. Then open driver control through the link **`https://IP:3443/control/shifts`** (they are ready for you in that same Settings section).

> **The security warning and how to remove it.** The first time a device opens the `https://` link, the browser warns once (**"connection not private → continue"**); once you accept, the camera works. If you want that warning gone, **install the PitWall CA** on the device: Settings has **Download CA** and the **`/cert`** page with a step-by-step guide for **iPhone/iPad, Android and Windows**. Installing the CA once is enough even if the network IP changes: PitWall only re-issues the server certificate and the device keeps trusting it.

## 12. Endurance tyre control

In an **endurance** race you can keep track of the **tyre sets** each team uses. The allotment —the sets **everyone** starts with— is set when you create the race (wizard, step 1, **"Tyres per team"** field). With **0**, control is off and everything works as before.

It opens **two ways**:
- From the race, with the **🛞 Tyres** button (only shows in endurance races and with an allotment greater than 0).
- As a **kiosk** at `/control/tires` (from the home menu: **Competition → Tyre control**), which **auto-detects** the endurance race currently running —just like the shifts kiosk—. Ideal to leave open on a tablet next to the pit.

The screen is a **grid with every team**. Each box shows the team name and two numbers: **Available** and **Used**.

- **One click on the box = hand out a set**: available goes down by one, used goes up by one, and it is **recorded in which heat and at which minute:second of the race** the change was made (stamped with the running heat and its clock; if none is running at that moment, it is saved without a time).
- The **pencil** on each box opens that team's **history**, where you can **delete** an entry (the set returns to Available), **edit** its heat and time (mm:ss) or **add one by hand** (heat, time and a note).

The counters are **not stored raw**: they are **derived** from the entries (allotment minus hand-outs), so undoing never leaves a mismatch. If a team goes over its quota, its **Available** can go **negative and red** —meant for when you give an extra set beyond the allotment.

In the header, next to the allotment, the **🗒️ Change history** button opens —in a **new tab**— a **page** with the **global log for the whole race** (not just one team's). It is laid out as a **table in columns** (up to **three columns**) that uses the screen width so you can see it almost **without scrolling**. Changes are **grouped by heat**: **every heat** is listed, and those with no changes are still marked **“— no tyre changes —”**. Within each heat, every hand-out shows the **team** (with its colour dot and name), **which set number** it was for that team (**set N of the allotment**, counted in chronological order —1, 2, 3…—, in **red** if it went over quota) and the **minute:second of the race**. Changes with no heat assigned go to a **“No heat”** group at the end. It is **read-only** —to delete, edit or add by hand you still use each team's pencil— and it **refreshes live** while tyres are being handed out.

**In the live view**, each team card shows a **🛞 indicator with the number of tyre sets used**, alongside the existing **starts (⚠️)** and **pit-stops (🔧)** warnings. It **updates instantly** —no reload— the moment you record a change in the tyre control, and it **flashes** when the number goes up. It only appears in **endurance races with tyre control**, and it works whether the heat is **running or waiting**.

> Everything syncs instantly across open screens, and the **heat:time** indicator ticks along with the race.

## 13. Technical inspection from PitWall Control

If your club runs **technical inspection** of the cars through **PitWall Control**, those results can also reach PitWall — over the same network bridge as batches, with the same PIN and the same **Ecosystem connection** switch (see *Importing a batch from PitWall Control*).

Heat by heat, Control sends the **snapshot** of what it has inspected per team: **weights** (starting, final and minimum car weight), **motor** (type, rpm, ums), **pinion/crown gear** (make, teeth, diameter, material), front and rear **wheels**, **braid**, **suspension**, **chassis bed**, **chassis**, **tyre**, whether it was **passed** or not, and **notes** —with photos, if any.

**How it looks in PitWall.** As soon as the first submission arrives, the race page shows a **🔍 Inspections** button, which opens a screen with every inspection **grouped by heat**.

> **Read-only.** PitWall never edits or creates an inspection: everything is done from PitWall Control. Every new submission **fully replaces** that race's inspections (there's no accumulating separate hand-outs).

> **Which race it lands on.** If Control specifies the race explicitly, PitWall attaches the inspections to that one. Otherwise it looks for an existing race with the **exact same name**; if there's still no match, it **automatically creates** a minimal race for the inspections to live in — the same behaviour as importing a batch.

## 14. Lap by lap and corrections (add / remove laps)
![img: 30-correcciones.png]

From the race (the **lap correction** button in the live screen or in results) you enter the **lap by lap** of each heat. It serves to fix wrongly recorded readings.

- **Left**: the lanes of the heat; pick the team/driver to review.
- **Right**: their lap list — **LAP** (no.), **TIME**, **CLOCK** (race moment) and **Δ PREV.** (difference from the previous lap).
- **Actions per lap**:
  - **Transfer** (↔) — pass the lap to **another lane/team** (if the system assigned it wrong).
  - **Ghost** — mark the lap as invalid (doesn't count) without deleting it; it can be **restored**.
  - **Delete** (🗑) — remove a lap.
  - **Add manual lap** — if a crossing was missed, you add it by hand.

**Corrections while the heat is running.** Each correction shows **instantly** on the live screen and in the standings, without waiting for the next crossing, and lap numbering stays right (for example, after adding a lap by hand, the next crossing gets the correct number). If the heat has already finished, any open live screen reloads itself with the corrected data.

**Final sectors of the batch (optional).** The **fraction** (how far into the lap each car was when the flag fell) is calculated automatically, and that is still the default. If the automatic value is misleading —a car that went off or stopped and keeps “moving” in the estimate— you can enter it yourself, as a track sector: set **Settings → Preferences → "Manual correction of the fraction"** to **Allow manual correction**. From then on, when the **last heat of a batch** ends, a **Sectors** button appears in the live view, on the race sheet (at the top and on each finished batch) and in the race-in-progress banner on the home screen. It opens the **Round sectors** screen:

- One row per participant with their **laps in each heat** (M1, M2…), the **Round laps** and the race **Total laps** so far. They are **read-only**: to change them, the buttons at the bottom take you to each heat's **Lap corrections**.
- The **Final sectors** box: the sector where the car was left when time ran out in its last heat of the batch, from 0 to 99 with the default scale (see **Sectors per lap** in *Settings*). The automatic value is shown **in grey** as a hint and, if you leave the box **empty**, that is the one used. What you type is tagged **“manual”**.
- **Enter** moves to the next box (on the last one, it saves) and, when you leave each box, the table **re-sorts** by laps and sector. If you only fill in some, a notice reminds you that the rest are compared using the automatic value: for a consistent tie-break, fill in all or none.
- **Save sectors** saves them all at once; if any value is not valid, nothing is saved and it tells you which one. With several batches, the drop-down at the top jumps from one to another.

On **equal laps**, the sector you type **wins the tie-break**, in the batch standings and in the final ones, ahead of “who crossed the line first”. Until the batch has finished, the screen says so and does not let you type. If you set the fraction back to automatic, the sectors you typed are kept but not applied, and when a **heat is re-run** what was typed for it is cleared, because it is run again. This screen replaces the **Fraction** box that used to be in **Lap corrections**: fractions corrected with it are kept and still win. The *Statistics manual* explains the tie-break in detail.

> Use it with judgment: corrections change totals, averages and classification of that heat.

> **Automatic ghost laps.** A lap below the **Pt** (minimum time) is marked as a **ghost** and the lane that produced it **never** counts it. PitWall no longer reassigns it by guessing: it **holds** it and only assigns it to the lane that **confirms** it missed a crossing (when that lane crosses with a lap of ~double its average). If nobody confirms it, it stays here as a **ghost** for you to review by hand. With **multiple circuits** (a DS-300 aggregator or several BART Masters), automatic assignment **never crosses from one circuit to another**: a ghost can only be certified on a lane of its own circuit, never on another (they're physically separate tracks).

## 15. Results and exports
![img: 10-results-comparativa.png]

When it finishes (or at any time) go into **Results**:

- **Results** (grid): per participant, each lane with **Fastest / Average / Consistency / Exits / Pit-stops**. In **passes/repeat-lane** races, each lane is broken down into its **occurrences** (1/2, 2/2) to compare.
- **Progression / Positions / Gap to leader / Gap (grid) / Advanced statistics**: different analysis views (explained in detail in the *Statistics manual*).
- **Drivers** (team endurance races with QR check-in): per driver, driving time, heats, laps, laps per hour, best, average, consistency, exits and pits, by team or in a table of all drivers (see the *Statistics manual*).
- **By lane**: in standings order, each participant with their laps, their sector and, lane by lane, the laps they did and their best time. The best time on each lane across everyone is highlighted, and the sector is blue if it was typed by hand. Click a column title to sort by it: **Laps**, **Sector** and each lane's laps go from most to fewest first (▼) and the other way round with another click (▲); each lane's best time puts the fastest first. **#** goes back to standings order (its number is still the overall position), and anyone with no data («—») always goes last. The results **Excel** has the same in the **Standings by lane** sheet.
- Next to the laps, the standings show the **last heat's fraction in sectors** (`+45` instead of `+0.45`): blue if it was typed by hand and grey if it is the automatic one.
- **Export ▾**: a single menu gathers **Excel**, **Points (xlsx)**, **Points (csv)**, **Control** (csv), **area-corse** and **Export for GitHub**, each option with a line underneath saying what it does. **PDF** remains a separate button. In team endurance races with check-in, the **Excel** also includes a **Drivers** sheet (team, driver and their figures; laps without check-in in a grey "Not checked in" row).
- **area-corse**: downloads the race's **overall standings** as a CSV in the format the Italian platform **Area Corse** (area-corse.it) imports, so you can publish your club's races in their championships. The driver identifier in the file is PitWall's **internal ID**; Area Corse matches each result by the **name** of the driver or team, which is included. The sectors column uses the **Sectors per lap** scale from **Settings → Preferences** (100 by default).
- **Exporting to Excel** (results, points and shifts report) **only works when the race is stopped or finished**: you can't get the Excel while a heat is running (that job is heavy and would stall the timing, risking a missed crossing). If a heat starts while one is being generated, the export is cancelled and you just run it again afterwards.
- If the race has the **Category** and **Car** switches on (see *Creating a race*), the **results Excel** adds those two columns **next to the name** on the **Standings**, **Best lap** and **Results** sheets. With them off, the Excel comes out exactly as always.

![img: op-exportar.png]

**Public results.** There's an open page —**Results**, in the home menu— where anyone can consult (without touching anything or being able to edit) the results of the **finished** races. It's the one you share with drivers and public so they can look at the classification and statistics of the race. The page has a **search box** (by race, circuit, or team or driver on the podium) and **All / Sprint / Endurance** tabs. The latest race is **featured** at the top, full width, and each card shows the type, end date, circuit, how many drivers or teams and heats it had, the **podium** with its laps and the race's **fastest lap**.

![img: op-resultados-publicos.png]

## 16. Training
![img: 40-training.png]

Besides races, PitWall has a **Training** mode (the **Free practice** and **Competition practice** buttons on the home screen) to run without setting up a full competition. There are two modes:

- **Free training**: records **laps per lane without a team structure**. Ideal for open sessions where each person tries the car and track; there's no rotation or classification, just times per lane.
- **Competition**: teams or drivers assigned to lanes with **automatic rotation after each batch**, like a race but designed to practice the championship format.

Choose the mode, assign the lanes and press **Start**. Live timing works the same as in a race (box GO, laps, best/average per lane).

**Training and the box GO.** When you **enter training** (open free training or start a competition one) from the track computer, training takes the GO, unless a **heat is running**, a **batch is half-run** or a **pole** is on (see *Who gets the box GO* in *Running the race live*). From the TV or a phone on the network nothing changes.

- If the GO is **not** training's, the screen says so and why: heat running, batch N half-run, live view of “X” open on this computer, pole running or simulated race. If the race has asked for it but hasn't started yet, the notice has a **Give GO to training** button. This notice replaces the old “There is an active race…” one, which showed up whenever a race was active.
- **Competition training** no longer starts at the same time as an official heat or a pole with the same GO.
- The **desktop app** opens free training at startup (if enabled in **Settings → Windows and screens**) unless the GO belongs to a race or a pole; before, any active race was enough to stop it opening.
- With a **DS box**, if someone gives the **GO on the box before opening PitWall**, that GO never reaches the program. Even so, free training **starts by itself on the first crossing** that carries a lap time (and that lap already counts). The clock counts up, because the duration came in the missed GO, and training ends with the box's finish or STOP. It does not start if the GO belongs to a race or a pole, with a competition training set up, with the box paused, or in the **30 s** after the box finishes or stops, so a car crossing by inertia after the flag does not open a training. Nothing changes with TicTac, Arduino, Phidget, BART or simulation: there PitWall gives the GO.

![img: 41c-training-go-aviso.png]

**The training live view.** At the top you have the same buttons as in the race live view (**GO**, pause, **STOP**, voice, **View**, reset, full screen and **Back**). Each lane's card shows:

- the **last lap** and its gap to the best;
- the **Best / Average / Record** row;
- the **last 10 laps** (newest on top) or, if you choose it in **Settings → Preferences → "Practice lap history"**, the **best 10**, best first; in large type and each with its lap number in front (with a practice already open, the change shows after reloading);
- a **pace chart** with best-lap and average lines: hover (or tap) a point to see the lap number, its time and how far it is from the best. The scale fits your normal laps: a much slower lap (an off, a car change) drops to the bottom with a red ▼ mark instead of flattening the rest, so you can see the tenths you gain or lose each lap. The average line is that of the normal laps.

![img: 41-training-free.png]

**When the session ends, the times stay on screen.** When it finishes (end signal from the box or time up), each lane’s laps, best, average and pace chart stay visible so you can go over them; they are cleared on the **next GO**. Each lane’s **Record** is kept between sessions and is only cleared with **Reset**.

The **compact view** (**View** button) sums up each lane in little space: the last lap with its gap, Best / Average / Record and a mini pace chart.
![img: 41b-training-compact.png]


**Setting up a competition training.** The form goes in **numbered steps**: circuit, participants and lane-change sequence. To add teams, type in the **catalog search** (**Enter** adds the first match). Each participant can be **moved up or down a lane**; **Draw lanes** shuffles them at random and **Clear all** starts from scratch. If two participants share the same name, PitWall warns you. In the sequence, **Natural order** puts it back to 1, 2, 3… A **fixed bar at the bottom** sums up the lanes, how many are on track and how many in reserve, next to the **Prepare session** button.

**Competition training sessions are saved.** When **each heat's flag drops**, PitWall saves one row per lane that ran, with its **participant**, its **laps**, its **best lap** and its **average**. Participants who are **resting** and lanes **with no crossings** leave no row. A **forced stop does not save** that heat: it's discarded and repeated in full.

From the competition training setup, the **See saved sessions** link opens the list of sessions (**date**, **no. of heats**, **participants**, **laps** and **best lap**), most recent first. Pressing a session shows its detail with two blocks:

- **Classification** for the session: the winner is whoever **adds up the most laps** across all their heats and, on a tie, whoever has the **best lap**. The **average** is that of **all** their laps, weighted per heat (a 40-lap heat carries the weight it should against a 3-lap one).
- **Heat by heat**: the breakdown of each heat, lane by lane.

Each session can be **deleted** from its detail. If you stop the session with **STOP** and it saved at least one heat, PitWall takes you straight to **its** results.

> **Free training** does not save results: it's an open session of times per lane.

## 17. Settings
![img: 04-settings.png]

**Settings** are organised with a **side menu**: **Data source**, **Preferences**, **Local network**, **Security**, **Online tracking**, **Integrations** and **Diagnostics**. Each section has its own screen, the menu shows status dots (timer, tunnel, debug mode) and saving brings you back to the section you were in. At the bottom, a **fixed save bar** warns you about **unsaved changes** and which ones **need a PitWall restart** (only the network interface and HTTPS; everything else applies on save).

- **Data source**: choose where crossings come from — **Simulation**, **DS** (one box per port, with its lane count), **DS-300 aggregator** (several boxes over a single COM port: set the **port**, **baud** —57600, 8N1— and **number of boxes** 2/3/4 → 16/24/32 lanes) or **BART** over Bluetooth (it connects over **direct BLE** by default; **TCP** stays in the list for the emulator or a BLE→TCP bridge). With the aggregator, lanes are numbered consecutively (box 1 → 1–8, box 2 → 9–16…) and a single start signal launches all boxes. If you use **several BART Masters** (one per block of lanes), add one row per Master with its **BLE name** (e.g. `BART_TRACK1`, `BART_TRACK2`…) and **lane count**: they're numbered consecutively just like the DS-300 aggregator boxes, and each Master has to be paired separately.
- **Port setup, kept simple**: for each DS circuit (and the aggregator) you only see **Port** and **Baud rate** at a glance. Pick the **port** from the detected list; if yours isn't there, tap **"Type the path manually"** to enter it (e.g. `COM3` or `/dev/ttys003`). The **baud rate** is a dropdown with the usual speeds (9600–921600), with **"Type manually"** for an out-of-list value. The fine serial settings (**Data bits, Parity, Stop bits, Flow control**) are folded under **"Advanced port options"**: they default to **8N1** and rarely need touching.
- **DS model**: the card that used to be called "DS-300" is now called **"DS"**. Each circuit has a **Model** selector: **DS-300**, **DS-200**, **DS-030** and **DS-080**. Choosing a model sets its own **speed** (baud rate) —**56000** baud for the DS-300, **4800** for the others— and you can change it by hand. The **DS-200** has **2 lanes**; the **DS-080** carries **two circuits on a single port** (lanes 1–8 and 9–16). With a DS, **the box is in charge**: the GO, pause and finish come from the device itself.
- **TicTac (TicTacSlot "Lap counter")**: it has its **own card** in **Data source**. It is a **USB** device (it creates no COM port): PitWall detects it by itself, just plug it in, **even if PitWall is already running**. If you unplug it, it is marked as down and **re-attaches by itself** when you plug it back in. Settings shows its status: **"✓ TicTacSlot detected over USB"**, **"Not detected: connect the interface by USB"** or **"USB reading not available in this installation"**. The **Connection** selector offers **"USB (automatic)"** (default) or **"Serial port (emulator or bridge)"**, the latter only for tests with the emulator. Choose the **number of lanes** (1–8). Each lap time comes from the **device's own clock**. PitWall sends it the **start, pause, resume and stop** orders, so the interface **switches track power on and off** with its relay (see *Running the race live*). On **macOS** it may ask for the **"Input Monitoring"** permission; on **Linux** a udev rule is needed to access the USB device.
- **Arduino (PC Lap Counter protocol)**: it has its **own card** in **Data source**. Choose the **COM port**, the **speed** (**9600** baud unless it was changed on the device) and the **number of lanes** (1–8). It works with any device that runs with PC Lap Counter in "Arduino" mode. If the device sends its own lap time, that one is used; otherwise PitWall measures it as each crossing arrives. Pit, stop & go, RFID and transponder messages are received but not used. Its messages show up in **Diagnostics → Frames** with the "Arduino" label. **Close PC Lap Counter** first: only one program can read a COM port. For now it has **only been tested with an emulator**, not with a real device: do a test before the race.
- **Phidget (InterfaceKit boards)**: it has its **own card** in **Data source**. Pick each board by its **serial number** and how many lanes it detects, and say what each input and output does: which input detects each lane (on activation or deactivation, so you don't have to rewire; on the 8/8/8 also the **analog inputs**, with a threshold), which inputs are **track buttons** (start, pause, resume, start/pause/resume, end of race and power) and which outputs switch the **power** and the **start lights** (5 lights, GO, STOP and the yellow light), with the option to invert them as in PC Lap Counter. Power can be on another board, for example a 0/0/4 relay board. If an input or output is used twice, you're warned when saving. In **Diagnostics → Phidget input and output test** you see each input live (run a car and watch which one lights up) and can switch each output; with a session on track the outputs can't be touched. **Close PC Lap Counter** first: only one program can open the board (PitWall picks it up by itself once it's closed). On **Linux** a udev rule is needed. The new **1018_3** boards don't work (not with PC Lap Counter either). For now it is **untested with real boards**: do a test before the race.
- **What has been tested and what hasn't**: only the **DS-300** has been checked against a real device. The **DS-200, DS-030 and DS-080** follow the protocol document and are **untested with hardware**; the **TicTac** has not been tested with the physical device yet either: **power control** has only been tested with the emulator, and interfaces working with the **old TicTac program** might not accept those orders. If you use them, run a test before race day.
- **Preferences**: the **App mode** (basic or advanced; see *Introduction*), the **How participants are entered in a batch** setting (*Type in the lane*, the default, or *Drag drivers*; see *Batches, participants and rotation*), the **Practice lap history** (last 10 or best 10; see *Training*), the **Live view order** (by projected standings or by actual laps; see *Running the race live*), the **Manual correction of the fraction** (Automatic —recommended, the default— or Allow manual correction: with the second, when each batch ends a **Sectors** button appears to enter each participant's final sector, which wins the tie-break on equal laps — see *Lap by lap and corrections*), the **Sectors per lap** (only shown with manual correction: how many sectors a lap is split into, 100 by default —the Area Corse scale—, from 2 to 1000; sectors go from 0 to that number minus 1 and, if you change it, the ones already entered are rescaled in proportion), the **Wait for crossings after the end** (how many seconds PitWall keeps waiting, after a heat ends, for the crossing that times the flag lap; 0 to 10 s, 1.5 s by default, and 0 disables it — see *Running the race live*) and the global **Lane colors**: the ones used when there is no scenario or the scenario has no colors of its own. Click each swatch to change its color; **Save colors** applies them instantly without touching the timing connection, and **Factory colors** restores the original palette.
- **Club name and logo** (in **Preferences**): type the **club name** (up to 80 characters), pick its **logo** with **Choose logo…** (PNG, JPG, SVG or WebP; PitWall scales it down to 512 px on its own) and press **Save**; **Remove logo** deletes it. While **“Use the club name and logo”** is on (it is off by default), they appear next to the PitWall logo —which always stays— on: the **Excel** files for results, points and driver shifts (a band at the top with the logo and the name); the **results** on screen, when **printing/PDF** and in the **HTML** export, and the **shifts report**; the header of the **TV screen**, to the left of the race name; and the driver and team **QR codes** (a band at the top and the small logo on each card). The **CSV** files do not change. The logo is stored in the database, so it is included in **backups** (max. 1 MB).
- **Remote control (macro keyboard)** (in **Preferences**, **“Remote control”** card): lets you give **GO**, **pause / resume** and **STOP** from a **USB macro keyboard** (to the computer it is a normal keyboard that sends a key combination), without touching the screen. Turn it on with the **“Turn on remote control”** switch; each action has its own combination: press **Record**, hit the combination on the macro keyboard (or the computer's) and press **Save**; **Default** restores the factory one (**Ctrl+Alt+Shift+G**, **P** and **S**; on Mac, ⌘+⌥+⇧). Keys **F1 to F24** also work; it is best to use **combinations nobody presses by accident** (for example F13–F24, or several modifiers at once), because the combination is captured system-wide. PitWall will not save repeated combinations or ones without a key. Good to know: (1) it **only acts when PitWall gives the GO** (TicTac, Arduino, Phidget, BART or simulation), like the on-screen buttons; with a **DS box** the box is in charge and the key does nothing. (2) In the **desktop app** it works **even when PitWall is not in front**: the order goes to the window in front and, if that one has no GO button, to the last one you used (race live view, free training, competition training, pole and warm-up). In the **browser** it only works with the PitWall page in front. (3) **STOP asks for two presses**: the first shows a large “Press STOP again to stop” for **3 seconds** and the second stops with no question, so an accidental press cannot cut the heat. GO, pause and resume show a short notice so you can see the order arrived. (4) If **another application** (or another open copy of PitWall) already uses a combination, when saving it tells you which one could not be registered: choose another. (5) If your macro keyboard's software **only exists for Windows**, set it up there and **save the configuration to the keyboard's internal memory** so it works on any computer, including the app installed on Mac or Linux.
- **Windows and screens** (desktop app only): choose on which **screen** and **how it opens** (window, maximised or full screen) each type of window: **Free practice**, **Live**, **TV**, **Live pole** and **Le Mans**. For example, the operator on the laptop and the live view full screen on the public display. Screens are numbered (1 = the main one, the rest from left to right) and **Identify screens** shows each screen's number for 3 seconds. The rule applies when the window opens and also when a window **moves on** to that page: the race window that switches to the live view at the GO, or the pole when you press **Start Pole**, repositions itself on its screen and mode (if it was full screen on another monitor, it leaves full screen first). Reloading or moving from one heat to the next does not move it again, so you can still reposition it by hand. With the home screen set to **«Open links in: This window»**, these pages are not loaded in the main window: they open separately on their screen (without duplicating one that is already open) and the main window stays with the operator; when the pole starts, the main window goes back to the race page. If the chosen screen is not connected, the window opens on the main screen in window mode. **Free practice** can also **open when PitWall starts** (it does not if the next GO belongs to a race with a half-run series or to a pole). All of this is saved on the computer, not in the database, so it does not travel with backups.
- **Local network**: network interface, restrict web access and local HTTPS (for the QR camera).
- **Security**: a **password** so only those who know it can enter **System** and **Catalog** (see *Access password* below).
- **Public tracking over the internet**: publish the public views on the internet to follow the race from outside the venue (see the next section).
- **Integrations** (Infolap compatibility, switched on and off instantly) and **Diagnostics** (debug mode and tools to investigate a problem).
- **Updates** (desktop app only): check for, download and install a new version of PitWall without leaving the program (see *Updates*, below).
- The **language** (ES/EN) is changed from the page footer.

![img: op-colores-carril.png]

**Access password.** It keeps people who don't know the program from touching what they shouldn't. In **Settings → Security**, switch on **"Require an access password"**, type the password twice (at least 4 characters) and press **Enable with this password**. From then on the password protects **only the System buttons** (Settings, Database, Sync catalog, Sync race, Ecosystem connection, Troubleshooting and the online-tracking tunnel) **and the Catalog buttons** (Drivers, Teams, Cars, Categories and Scenarios), also on the PitWall computer itself and in the desktop app. The browser you enable it from stays signed in until you press **Lock** or **Sign out**, and the timing connection is not touched.

- Everything else needs **no password**: the **home screen** and all of **Competition** (races and their wizard, practice, live screen, TV, lap corrections, driver and tyre control, results, live stats), plus **Lap** (with its PIN), the **mobile app**, the link between master and slave PitWalls and imports from PitWall Control (with their PIN). So anyone can run a race without knowing the password. The only part of the wizard that asks for it is **+ New circuit**, because it opens Scenarios.
- It works together with **Restrict web access** in **Local network**: it is added on top of that IP restriction.
- After **5 failed attempts** in a row, that device has to wait **30 s** before trying again. The PitWall computer itself is never locked out.
- On the home screen, before signing in, the **System** and **Catalog** buttons show a **yellow padlock** and the header shows **Sign in**. Pressing a padlocked button brings up the password screen (with **← Back to home** in case you don't know it) and, once signed in, takes you straight to that page. With the session open, the header shows **Lock**, which signs you out at once (for example when you leave the computer unattended).
- The password **stays on after PitWall restarts** (it is stored in the database). What a restart drops is the **session**, so you have to sign in again. **Sign out** is in the same section.
- **Change password** sets a new one; **switching it off** deletes the password.
- **Forgot it?** Close PitWall completely and start it in **recovery mode**, with the environment variable `PITWALL_DISABLE_PASSWORD=1`: while it is set, no password is asked. Go to **Settings → Security**, set a new one (or switch it off), then close PitWall and open it again the usual way. How to start it like that:
  - **Mac** (installed app), in Terminal: `PITWALL_DISABLE_PASSWORD=1 /Applications/PitWall.app/Contents/MacOS/PitWall`
  - **Windows**, in PowerShell: `$env:PITWALL_DISABLE_PASSWORD=1; & "$env:LOCALAPPDATA\Programs\PitWall\PitWall.exe"` (the path of the normal install, for your user only; if you installed it for all users it is usually `C:\Program Files\PitWall\PitWall.exe`)
  - **Linux** (AppImage), from the folder where it is: `PITWALL_DISABLE_PASSWORD=1 ./PitWall*.AppImage`
  - **From source** (development): `PITWALL_DISABLE_PASSWORD=1 npm start`

**Database.** **System → Database** (`/database`) has a menu with **Summary** (how many races, teams, drivers, circuits and laps there are, plus the file size), **Export / import race**, **Backup** and **Restore backup**.

**Exporting and importing a race.** To bring a race you ran at another club onto your PC without moving the whole database. **Export race** downloads a **`.pwrace`** file with everything: teams, drivers, rounds, heats, laps, driver shifts, tyres, events, inspections with photos, pole and categories (a 24 h race with 150,000 laps takes about 3 MB). **Import race** adds it as a **new race, instantly and without restarting**, leaving your other races untouched; if its circuit does not exist on this PC, it is created.
- The **same race cannot be imported twice**: PitWall warns you and links to the one you already have.
- A race with an **unclosed heat** cannot be exported: close or cancel it first in **Troubleshooting → Stuck heats**.
- A race that was **in progress** comes in as **pending**, so it never picks up the DS GO on this PC.
- Export and import wait until **no heat is running**, just like the Excel export.

![img: op-database-carrera.png]

**Database backup.** **Backup** and **Restore backup** let you **download** a full snapshot of your data (`.db`) and, if you ever need to recover an install or move PitWall to another PC, **upload** a backup to restore it: the upload is validated (it must be a real SQLite database) and stays "pending" — nothing is replaced right away, it only applies once you **fully close PitWall and reopen it**, and your current data is backed up automatically before applying it. You can cancel a pending import at any time before restarting.

**Automatic backups.** On top of that, PitWall saves a copy of the database by itself **every time it starts**, before touching it, in the `_backups-auto` folder next to it. The **last 5** are kept and, with the same version, at most one every **6 hours** (restarting several times in a row does not fill the disk); the first start of a new version always makes one. It takes a fraction of a second and, if it ever failed, it never stops PitWall from starting. To recover one, upload it in **Restore backup**.

**Updates.** In the desktop app, **Settings → Updates** shows the **Installed version** and checks pitwall.es for a new one. It does so by itself at startup and every 6 hours and, if there is one, the footer says so (**New version vX**). **Check for updates** checks right away, **Download** fetches it (with the percentage) and **Restart and install** closes PitWall, updates it and opens it again.

- **It never installs with a heat, a practice or a pole running**: PitWall asks you to wait until it ends.
- Before installing it saves a **copy of the database** next to it (the last 3 are kept). Your races and settings are not touched.
- It installs by itself on **Mac**, on **Windows with the installer** and on **Linux with the AppImage**. The **Windows portable** and the **.deb** tell you about the new version and open the download page (**Open the download page**).
- Installing closes **every copy of PitWall** open on that computer. It does not appear in a browser: download the new version from pitwall.es.
- Installations from **v1.65.0** onwards update this way; an older one has to be updated once by hand, with the installer from the website.

**Version history.** In the **footer of every page** you see PitWall's **version** number. Pressing it opens the **Version history** (`/changelog`), with what was **Added**, **Improved** and **Fixed** in each update. The version **goes up with every update**, so you always know which PitWall you have and what has changed.

## 18. Public tracking over the internet
![img: op-seguimiento-publico.png]

By default PitWall's views (the **live timing**, the **Results** and the **PitWall Lap web view**) are only visible on the **local network**. With **Public tracking over the internet** each club can **publish them on the internet** so drivers and public can follow the race **from outside the venue**, without opening ports or setting up a VPN: PitWall brings up the club's **own Cloudflare tunnel**.

> The **native app** of PitWall Lap doesn't go through this tunnel: it always needs to be on the **same local network** as the server, whether you publish it on the internet or not.

It's in **Settings → Public tracking over the internet**. There are **two modes**:

- **Quick.** PitWall generates a **temporary URL** (`*.trycloudflare.com`) on the fly: **no account or domain**. It's the option for a one-off afternoon; keep in mind the URL **changes on every start**.
- **Own Cloudflare.** You use the club's **tunnel token** and **your own domain**, so the **URL is fixed** and branded. The screen itself carries a **step-by-step guide**, with links to Cloudflare's **Zero Trust** dashboard and to the official documentation, to create the tunnel and paste its token.

**Controls.** **Start** / **Stop** buttons with the **status** and the **live URL** (to copy and share it). **Start** applies whatever you have on screen at that moment. You can enable **auto-start** so the tunnel comes up by itself when PitWall opens.

**Install cloudflared.** The tunnel is brought up by the `cloudflared` tool. If it isn't installed, the **Install cloudflared** button appears, which **downloads the official version** to PitWall's data folder — **without asking for administrator permissions**.

> **Security.** From outside, **only the public views are visible** (live timing, results and the PitWall Lap web view). The **app control** (creating, running or editing races) is **blocked**: no one from outside can touch the race.

## 19. Glossary (operation)
- **Race**: the complete event. Made up of batches.
- **Batch**: group of participants with their rotation; made up of heats.
- **Heat**: one timed run (all lanes at once) of a set duration.
- **Rotation**: how participants change lanes from one heat to another.
- **Rest**: a heat in which a participant doesn't run (a `0` gap in the sequence).
- **Pass**: a complete run through the lane sequence; N passes = N× heats.
- **Repeat lane**: run each lane N consecutive heats, adding up laps.
- **GO**: the start signal (from the DS box) that launches the heat.
- **Ghost lap**: a lap marked as invalid (doesn't count), restorable.
- **Exit (⚠️)**: a lap that takes longer than that driver's fastest lap on that lane during the heat + 1.5 s (like TicTac's “slow laps”); if it takes twice their clean average or more, it's a pit-stop (🔧). Live it's provisional: when the fastest lap improves, earlier laps can become exits.
- **Pole**: a pre-race qualifying session (optional); everyone runs on the same lane and their best lap sets the starting grid.
- **Race events**: the (🗒️) page with the heat-by-heat log of everything happening in the race —GO, pauses, end of heat, ghost laps, driver check-ins…—, live.
- **Free training**: mode to record laps per lane without teams or rotation (open session).
- **PitWall Lap**: per-team/driver tracking from the phone (called-out laps, position and, in the app, tyre strategy) — as a web view with PIN or as an installed native app.
- **PIN**: per-team code to enter their panel in the PitWall Lap web view (the native app doesn't use one: it discovers the server on its own on the local network).
- **Pt (minimum time)**: threshold below which a lap is considered a ghost crossing and doesn't count.
- **Scenario**: a saved track (tracks, lanes, sequence and minimum time) reusable across several races.
- **Category**: a car/driver class (GT, Touring, Classics…); allows a different Pt per category.
- **Catalog**: reusable library of drivers, teams and cars (importable via CSV).
- **Driver QR**: a code that identifies the driver to record their shift when scanned.
- **Shift**: the period a driver is at the wheel within their team in endurance.
- **DS**: the timing box that detects the crossing at the line.
- **Import batch**: bring in an event set up in PitWall Control (by JSON or over LAN + PIN) so PitWall auto-creates the race.
- **PitWall Control**: the championship-management app that sets up the event and receives the results from PitWall.
- **Public tracking over the internet**: publish the public views (live timing, results, Lap) on the internet with the club's own Cloudflare tunnel.
- **Cloudflare tunnel**: a connection that exposes PitWall's public views on the internet without opening ports (Quick mode with a temporary URL, or Own Cloudflare with a fixed domain).
- **Version history**: the page (`/changelog`) opened by the version number in the footer, with what was added, improved and fixed in each update.
- **Final sector**: the sector of the lap where a car was left when time ran out in its last heat of the batch. With the fraction set to manual it is entered with the **Sectors** button and breaks ties on equal laps.

# Chicken Race 3D

A static Three.js game. No build step or package installation is needed.

## Run locally

Serve this directory over HTTP (ES modules need HTTP rather than opening the
HTML file directly):

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open <http://127.0.0.1:8000>. Three.js is loaded from the CDN in the import map,
so an internet connection is required. GitHub Pages serves the same files as-is.
A browser with WebGL support is required. If 3D graphics fail to start, check
that WebGL and hardware acceleration are enabled in the browser, then reload.

W/A/S/D move your chicken relative to the camera: W forward, S backward, A
right, and D left. Diagonal movement is supported without extra speed, and your
chicken smoothly turns to face the direction it moves. The arrow keys orbit the
camera without moving your chicken. After three seconds without camera input,
the camera returns to its default view.
In Chicken Blaster, the arrow keys aim instead, turning the chicken as well.
House and shop entrances are open. Walk through the lobby arch at the end of the road to the
red button inside, then press E to open the minigame menu. Choose **Random** for
an equal chance of Race, Pillow Dodge, Door Dash, Egg Heist, Egg Battle, Maze Race,
Chicken Blaster, Monster Survival, or Cannon Race, or choose
**Choose minigame** to start any game directly.
Your chosen color and outfit follow you into solo and LAN games; LAN players
see one another's choices, even when they choose the same color. Equip items
before hosting or joining a room; each player's selection is sent when they join.
During Race, Pillow Dodge, and Door Dash, press **E** to spin for two seconds
(movement is half speed). In Egg Heist, **E** picks up or drops one egg instead.
Press **Space** to dash in the direction you are facing in those games and Egg Heist. The dash
keeps that heading until it ends. Spin and dive each have their own
three-second cooldown.

Standard gamepads, and the USB 8BitDo Ultimate 2C on Linux Chrome, are supported
in solo and LAN games: the left stick or D-pad moves in camera-relative W/A/S/D
directions (A right, D left), the right stick controls the camera or aim, A acts
as Space, and B acts as E. Menus and returning
from a finished game also support gamepads: use up/down to move between menu
controls, left/right to change a selection, A to select or return after a round,
and B to go back or close a menu. Connect a controller and press a button if the
browser has not detected it yet.

## Shop and coins

Walk into the shop and press **E** near the existing counter and shopkeeper.
The menu opens on **Shop**; **My stuff** contains everything you own. Red, green,
blue, purple, Gamer T, and headphones are free. The shop sells a baseball cap
for 17 coins, a pitcher's jersey for 18, orange for 5, and cyan for 8. Select
an owned item to equip it; select an equipped hat or shirt again to remove it.
The Santa hat (20 coins) and Christmas special shirt (22 coins) appear at the
top of the shop and each show that they are available December 1–31 each year.
Your balance, purchases, and equipment are saved in this browser on this server's
address. Clearing browser storage removes them; other devices have separate saves.
The standard clothing, headphones, and cap use the supplied exported GLB models.

Coins are awarded only in completed human LAN rounds, not against the solo rival:
first place earns 1 coin with two players; first and second earn 2 and 1 with
three; first, second, and third earn 3, 2, and 1 with four or more. Tied players
share a place and its reward; a full draw earns no coins. Rounds still end under
their normal rules: remaining race places use current progress, Egg Heist uses
egg scores, and eliminated players are ordered by when they went out. Equal
progress or simultaneous eliminations tie. A completed round can be credited
only once.

- **Cannon Race:** Race a solo rival or 2–8 LAN players through five walls. Use
  **W/A/S/D** to move relative to the camera into the cannon, then use those
  keys to aim, then press **Space** to launch. You gradually drop in flight. Press
  **E** or press **Space** again just before the wall to spin through it. At
  least **75%** of your chicken's footprint must overlap teal squares and the
  spin must still be active. Each wall has 12 squares, with more solid squares
  at each stage. Miss and you fall out of the race. After the fifth wall, run
  across the checkered finish line before anyone else.

- **Monster Survival:** Last player standing against the solo rival or 2-8 LAN
  players. Everyone starts together in the central room with **3 lives**.
  Every round generates a connected map 10% wider than Maze Race (21% more
  floor area), with narrow halls and five large rooms. W/A/S/D move relative to
  the camera;
  there is no spin, dive, or jump.
  Eight defenses (four flame guns and four traps) are scattered around the map, including one
  of each near the start. Press **E** to carry the nearest defense, then release
  and press E again to place it in front of you, facing your current direction.
  Only one can be carried at a time; walls block pickup and placement. Carrying
  either item reduces movement speed to 65% of normal.
  Ground flame guns fire a short 0.3-second burst only when a monster enters
  their forward cone, up to five units away (including its body radius).
  They stay idle without a monster target; players cannot trigger them.
  Traps kill monsters that step on them and remain reusable.
  Both traps and active flames also cost players one life, including the player
  who placed them. Defenses are inactive while carried.
  There are six regular monsters, two fast **Runna Monsters**, and one
  **Monster Blaster**. All three are twice their original size, with doubled
  collision radii, and move at half their original speeds. Runna remains the
  fastest type. Monsters and players block one another instead of walking
  through each other, even during hit protection.
  Monsters have a 50% chance to try to dodge an approaching trap, using a clear
  route around it when space permits; narrow halls can prevent a dodge.
  Monsters navigate around walls toward surviving players;
  blasters can also fire a projectile every three seconds when they have a clear
  shot. Contact or a projectile costs one life, followed by 1.5 seconds of
  protection. Walls stop fire and projectiles. Defeated monsters return after
  six seconds, at least ten units from every surviving player.
  Zero lives eliminates a player and drops their carried defense; simultaneous
  final eliminations draw. The solo rival collects and places the same defenses.
  Uses the supplied flame gun, trap, regular monster, and Runna GLBs.
  `assets/models/monster blaster.model` is an Asset Forge part layout, not a mesh;
  the game reads its exact part types, transforms, scales, and colors directly
  and rebuilds the drawing from that saved layout.
- **Chicken Blaster:** A first-person last-chicken-standing battle against the
  solo rival or 2-8 players over LAN. Every chicken holds the supplied
  `assets/models/chicken blaster.glb`, with visible wings and hands gripping it.
  Everyone starts with **30 HP** in solo and LAN; each bullet does **1 damage**, and the last
  survivor wins. Simultaneous final hits draw. W/S move; A/D strafe relative to
  the camera in both solo and LAN. Use the arrow keys to aim, or click the game
  to capture the mouse and aim horizontally and vertically. Hold the
  left mouse button or **Space** to fire, with unlimited ammo and a 0.45-second
  shot cooldown. Escape releases the mouse. Walls and cover stop bullets.
  Eliminated players cannot move or shoot. There is no jump, spin, dive, or
  climbing in this mode.
  The arena reads `assets/models/gun arina.model` directly. This Asset Forge
  file contains part names and transforms, not exported meshes, so the game
  reconstructs the supplied layout and colors with primitive geometry;
  decorative aircraft/mech pieces are approximations. Exporting a GLB from
  Asset Forge would be needed for their exact detailed appearance. Raised
  structures block movement, while the five low vent grates can be walked over.
  The rival navigates around cover and fires only when it has a clear shot,
  but its shots have random horizontal and vertical spread so it often misses.
  Human players' aim is unchanged, including over LAN.
- **Maze Race:** Race the red rival, or 2-8 human players over LAN, through a
  freshly generated, tightly packed 14-by-14 maze every round. Each layout has
  48 extra connecting passages, creating loops and alternative routes for
  reaching the exit or avoiding monsters. All racers start
  in the same blue chamber and race to the green **EXIT** near the far end.
  The maze has one-and-a-half times Egg Heist's playable floor area (about 53 by
  53 units), with
  narrow corridors and tall walls. The camera follows your chicken and
  moves closer when a wall is in its path, so it cannot peek through walls.
  Each maze has 2-4 wandering monsters. They only spot chickens within a
  forward-facing 90-degree field of view, at up to 12 units, with walls blocking
  their sight. A spotted chicken is chased; after losing sight, monsters search
  its last seen location before resuming their patrol, not its hidden position.
  The small arrow in front of each monster shows its facing direction and turns
  red while it searches or chases. Getting caught sends you back to the start;
  the first three chambers are safe from capture. Five catches eliminate a
  racer. The first chicken to reach the exit wins. W/A/S/D move relative to the
  camera; there
  is no spin or dive in this mode.
  The solo rival does not know the exit location: it chooses unexplored passages
  at each chamber and backtracks at dead ends, discovering the finish by exploring.
  Being caught clears its exploration memory along with returning it to the start.
- **Egg Battle:** Fight the red rival, or 2-8 human players over LAN, in a
  36-by-36 arena (twice Pillow Dodge's width and length). The camera stays
  behind your chicken by default. Twenty-five eggs are scattered across the map.
  Press **E** near a ground egg to carry it; you can hold only one at a time.
  Press **Space** to throw it in the direction you face. Empty-handed Space
  makes you jump in place, or keep moving normally while airborne, instead of diving.
  Each thrown egg hits at most one chicken for **1 damage**; everyone starts
  with **3 HP**. Jump over incoming eggs to dodge. Chickens at zero HP are
  eliminated; the last survivor wins, and mutual final hits are a draw.
  Holding E or Space does not repeat the action. Used and missed eggs reappear
  at their scattered starting positions after two seconds, so ammo never runs out.
  There is no spin ability in this mode. The rival collects eggs, aims, and throws
  using the same movement speed, pickup range, and throw rules as the player.
- **Race:** Start beneath the course arch. The first racer to touch the red
  landing at the far-side finish wins.
- **Egg Heist:** Collect eggs from the middle of `assets/models/egg-game-map.glb`
  and drop them in your outer pit, outlined green and labeled **YOU**.
  The center pile contains three eggs per player (six in solo, including the rival).
  The camera follows behind your chicken by default, turning with you.
  Press **E** near an egg to pick it up; press E again to drop it at your feet.
  You can carry only one egg at a time, and holding E does not repeat the action.
  Empty-handed chickens can also press **E** near another chicken to steal its
  carried egg. E takes the nearest egg within reach, whether carried or dropped;
  if you already have an egg, E drops it instead. Holding E does not steal repeatedly.
  Players can still steal dropped eggs from anyone's pit. Only eggs on the ground inside
  your pit count, not eggs you are carrying. Press **Space** to dash into another
  chicken and stun it for **1.5 seconds**, including when already touching.
  Stunned chickens cannot move, turn, dash, or interact with eggs.
  This works in solo and LAN games. After **1 minute 30 seconds**, the highest
  score wins; equal scores tie. Pit assignments maximize the minimum distance
  between players. Solo play includes an egg-collecting, stealing rival.
- **Pillow Dodge:** Survive longer than the rival in a small enclosed arena.
  Cannons outside the arena aim and fire blue pillows alternately at each
  chicken's position. Both chickens start with three lives, shown in the HUD.
  Each pillow hit removes one life and consumes that pillow; the first chicken
  to run out of lives loses. Simultaneous final hits are a draw.
  The default overhead camera shows incoming pillows and both chickens.
  The rival uses the same forward/turn controls, speed, and boundaries as you,
  with reaction delays. It eventually tires after 22-28 seconds and stops
  dodging, so incoming pillows will eventually use up its remaining lives if
  you survive long enough.
- **Door Dash:** Race the rival down a walled path through four evenly spaced
  gates (`assets/models/double-doors.glb`). Each gate has two arched doors: one
  secretly opens only for you and the other only for the rival, with a new
  random combination every playthrough. A locked door rattles and stays shut.
  The rival guesses too, switches after bumping a locked door, and works out
  its door when it sees you pass through yours. A monster (`assets/models/monster.glb`)
  walks behind you both at 85% of chicken speed and chases whoever is last.
  If it touches one chicken, the other wins; otherwise the first chicken past
  the yellow finish line wins. The camera starts directly behind you,
  and the monster turns translucent when it is close behind you.

The red rival uses the same chicken model and movement limits as the player.
In Race, it follows the supported course tiles from the arch to the far-side
finish and can also win by touching the red landing there.
All minigames start with a three-second countdown. Press Enter after any
minigame to return to the lobby, standing on the red button.
A red on-screen marker points toward the rival whenever it is out of view.
The countdown has arcade beeps, the race starts with a comic blast, and each
chicken squawks at its own random interval during any minigame. Audio starts when
you press E, which also satisfies browser sound permissions.
The race course uses `race-track.glb`, scaled to five times its original size.
`js/track.js` maps its flat ground tiles and route from the arch to the far-side
finish. Racers stay at the ground level, cannot climb raised blocks, and fall
when they leave a supported tile. The green ground is hidden during races so
falls are visible.
The lobby uses the road sketch on a compact 108-by-72 footprint. Houses and the
lobby building are about ten player chickens wide; the shop is scaled to three
times that size. All structures are scaled uniformly to preserve proportions.
Houses and shop have collision bounds around their visible footprints, with
entrances open; the lobby building itself is passable. The houses face away
from the central path.
Laness stands to the right of the starting player, beside a road connected to
the spawn by a small side road. Its entire front and back are open for walking
through; only its side walls block movement.

## LAN games (2-8 players)

For real multiplayer, one computer runs the included Node.js server (Node.js 18
or newer, no packages to install):

```sh
npm start
```

The host opens <http://localhost:8000>. Other players on the same local network
open `http://<host-computer-LAN-IP>:8000`. Allow TCP port 8000 through the host's
firewall if needed. Set `PORT` to use another port. All players must use the
same server; GitHub Pages and the Python static server support solo games only.
Three.js still loads from the CDN, so each device needs internet access.
After updating game code, restart `npm start` and refresh each player's page.
The running LAN server keeps its game rules in memory until restarted.
Refreshing only the browser does not update LAN round rules. Stop the old
server with Ctrl+C, run `npm start` again, then refresh every player's page
and create a new room. Served files are revalidated on refresh so clients get
the current camera and rendering code.

Walk into Laness and go to the **blue button on its right side**, then press
**E**. Choose **Host a game**, select **Random** or any of the same six
minigames offered at the red button, and choose **2-8 slots**. The host fills
the first slot. Other players choose **Play a game** and click a game in the
live list to join. The shared three-second countdown starts automatically
when the final slot fills; there are no AI players or extra Start buttons.

All chickens, controls, abilities, hazards, and results are synchronized by the server.
LAN Race renders all chickens and the chase camera from the same interpolated
positions, buffered by 100 ms to smooth the server's 20 Hz updates. This is
visual only; controls, eliminations, and results remain server-authoritative.
Race starts beneath the arch and is won by reaching the far-side finish or
touching the red landing there.
Pillow Dodge eliminates chickens at zero lives
and continues until one remains. Door Dash assigns alternating players to
opposite secret doors at each gate; caught chickens are eliminated, and the
first finisher (or last survivor) wins. Simultaneous winners share a victory;
simultaneous final eliminations are a draw.
Egg Heist supports all 2-8 players, with server-authoritative egg pickup,
stealing, pit scores, and a 90-second timer. Tied high scorers share the win.
Egg Battle synchronizes pickups, throws, jumps, HP, and eliminations on the server;
eliminated players watch until the last chicken remains.
Maze Race shares one server-generated layout and synchronizes monster patrols,
sight, pursuits, and start resets. Only the first exit arrival wins.
Monster Survival shares its generated rooms, monsters, defense ownership and
placement, projectiles, lives, and last-survivor result through the server.

Leave a waiting room to free your slot; if the host leaves, the room closes.
If anyone disconnects during a round, it ends for everyone with a notice.
Press Enter after a round to leave and return to the LAN button. The original
red-button minigame selection remains unchanged.

## Structure

- `index.html` and `styles.css`: page markup and presentation.
- `js/main.js`: startup, UI updates, and animation loop.
- `server.js`: static game server, LAN room discovery, membership, and authoritative rounds.
- `js/lan-client.js` and `js/lan-menu.js`: LAN connection, host/join menus, and live slots.
- `js/lan-game.js`: 2-8 human-player rounds using the shared minigame rules and hazards.
- `js/shop.js`: browser-saved inventory, equipment, and LAN coin rewards.
- `js/lan-race-view.js`: buffered, render-only interpolation of LAN race poses.
- `js/input.js`: keyboard and gamepad state, menu navigation, and focus handling.
- `js/audio.js`: generated countdown, start, and chicken sounds.
- `js/lobby.js`: movement, collisions, countdown, rival AI, and race rules;
  independent of the DOM and Three.js.
- `js/pillows.js`: equal-chance minigame list, pillow arena, throws, hit detection,
  and rival dodge decisions; independent of the DOM and Three.js.
- `js/maze.js`: procedural maze generation, pathfinding, monster vision and
  pursuit, capture resets, and first-arrival race rules, shared by solo and LAN.
- `js/survival.js`: generated rooms, placeable defenses, monster navigation,
  blaster projectiles, lives, and last-survivor rules, shared by solo and LAN.
- `js/doors.js`: Door Dash course, secret door assignments, rival door guessing,
  monster chase, and win rules; independent of the DOM and Three.js.
- `js/eggs.js`: Egg Heist pit spacing, pickup/drop, stealing, scoring, timer,
  and rival controls; independent of the DOM and Three.js.
- `js/egg-battle.js`: Egg Battle arena, scattered pickups, jumping, projectile
  hits, HP, and rival aiming; independent of the DOM and Three.js.
- `js/track.js`: shared track and lobby layouts, wall bounds, and gameplay constants.
- `js/world.js`: Three.js scene, lobby building models, `assets/models/chicken.glb` racers,
  animation, and camera.
- `assets/models/`: GLB models used by the game and additional model assets.
- `race-track.glb`: race course model, rendered at five times its original size.
- `pillow.glb`: supplied pillow model used for incoming projectiles.

Run the game-rule tests with Node.js 18 or newer:

```sh
npm test
```

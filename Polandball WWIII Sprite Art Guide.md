# Polandball WWIII Sprite Art Guide

Based on the Ukraine ball infantry, version 2 (polandball.js). December 2026.

## The look

Cute round body, serious military kit. The ball and eyes follow Polandball comics. The helmet, carrier and weapon follow real equipment. Volume comes from soft 3D light, and texture comes from short painted strokes.

All art is drawn in code on a 2D canvas. No AI images or video.

## Fixed rules

1. The body is a circle filled with the national flag.
2. Eyes are white shapes with black outlines. No pupils, no mouth, no nose.
3. No arms or legs. Two small gloved balls hold the weapon.
4. Every unit faces right. The game mirrors it for left.
5. A player must know the country from flag, helmet and camo, and the role from headgear and weapon.
6. Keep plenty of flag visible. Kit must not bury it.

## Size and layout

| Item | Value |
| --- | --- |
| Frame | 150 x 124 units, drawn at 2.5x |
| Ground anchor | x 60, y 112 |
| Ball radius | 25 |
| Weapon pivot | 4 right, 9 below ball centre |
| Weapon grip | near x 0 of the weapon drawing |
| Hands | radius 4.3, one on grip, one on foregrip |

Layer order, back to front: backpack, ball, flag, carrier and pouches, eyes, helmet, weapon, hands, effects.

## Line, light and paint

Outline colour is #14110d. Use 2.4 for the ball, about 2 for helmets and 1 to 1.5 for small parts.

Light comes from the upper right. Put a warm highlight there and fade to a dark blue-black shadow at the lower left.

Add about 130 short curved strokes over the ball, some white and some dark, at low opacity. Use a fixed random seed so the texture does not flicker between frames.

## Colours

| Use | Hex |
| --- | --- |
| Ukraine blue | #1765c0 |
| Ukraine yellow | #ffd21f |
| ID tape | #2383ef |
| MM-14 light beige | #b9ae8c |
| MM-14 light green | #8f9a6c |
| MM-14 swamp green | #5f6b45 |
| MM-14 grey green | #77806a |
| MM-14 dark grey | #44483f |

The MM-14 values are our own approximation, not an official swatch. The pattern is small blocky pixels in horizontal clusters.

## Headgear and kit by role

| Role | Headgear | Body kit |
| --- | --- | --- |
| Rifleman | TOR style, camo cover, blue tape | three magazine pouches, grenade |
| Assault | high-cut FAST, rails, ear defender, mic | three magazine pouches, grenade |
| Special forces | tan high-cut with night vision | magazine pouches, radio |
| Machine gunner | deep Kaska-2M style | ammo belt, large pouch, side bag |
| Anti-tank | ACH style | backpack with spare tube |
| Sniper, recon | boonie with ragged strips | magazine pouches |
| Drone operator | camo cap, FPV goggles, antenna | magazine pouches |
| Medic | helmet with red cross | medical pouch with cross, side bag |
| Engineer | helmet with clear visor | magazine pouches |

## Weapons

Draw each weapon from its real side profile. Get the outline right first, so it reads at small size. Then add stock, grip, magazine, sights, muzzle device and one highlight line.

| Weapon | Must be visible |
| --- | --- |
| AK | curved brown magazine, gas tube, front sight |
| M4 | collapsible stock, railed handguard, red dot |
| PKM | wooden skeleton stock, ammo box and belt, bipod |
| DMR | long scope, straight magazine, bipod |
| Javelin | thick tube, two end caps, sight unit below |
| RPG | pointed warhead, rear cone, wooden heat guard |
| AT4 | plain tube, end rings, yellow band |

## Animation

| State | Frames | Speed | Motion |
| --- | --- | --- | --- |
| Idle | 12 | 6 fps | slight breathing |
| Walk | 12 | 16 fps | small hop, squash, helmet lags |
| Run | 12 | 24 fps | higher hop, forward lean |
| Crouch | 1 | still | squashed, eyes narrowed |
| Fire | 6 | 30 fps | recoil, shake, flash, smoke, casing |
| Hit | 12 | 60 ms each | one of six reactions |

When firing, turn the weapon toward the target in 7.5 degree steps, up to 67.5 degrees up or down. Guided missile launchers get no muzzle flash. Launchers eject no casings.

The six hit reactions are flinch back, helmet flies off, knocked away, full spin, duck low and wild shake. Randomise the strength, eyes and debris. Show dust, sparks and camo scraps, with no blood.

## Adding a new country or unit

1. Collect real photos of its camo, helmets and weapons.
2. Pick the flag colours and the ID tape colour.
3. Build a new camo tile with 4 or 5 colours.
4. Give each role its own head shape. Check that the shapes differ in solid black.
5. Reuse the body rig, timing and hit reactions.
6. Test at real game size before adding detail.

For Russia, a starting point is EMR pixel camo, the 6B47 helmet and AK-12 or AK-74M rifles. Check these against photos before drawing.

Vehicles are not covered by the current code. As a proposal, keep the same outline, light direction and camo tiles, show the flag on a clear panel, and separate hull, turret, barrel and wheels into layers.

## Instruction to copy

Paste this when asking for a new sprite, and fill in the brackets.

> Draw a \[country\] ball \[role\] for Polandball WWIII, in pure canvas code with no AI images. Follow the attached art guide and polandball.js. Flag body, white eyes without pupils, no limbs, two gloved hand balls. Headgear: \[model\]. Camo: \[pattern\]. Weapon: \[model\]. Facing right, frame 150 x 124, anchor 60,112. Include idle, walk, run, crouch, fire with aiming, and random hit reactions. Research real reference photos first. Show a preview, then list what is still weak or unchecked.

## Check before accepting

1. Country and role are clear at game size.
2. Flag is still easy to see.
3. Weapon outline matches the real one.
4. Nothing covers the eyes.
5. Every state has been watched in motion, including hits and steep aim angles.

Not yet done for Ukraine: prone, reload and death animations.

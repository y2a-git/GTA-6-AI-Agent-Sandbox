# Neon Coast — Next-Gen Open-World Sandbox

Neon Coast is an original neon-lit 3D open-world sandbox experience built with Three.js and a lightweight Python launcher.

## Originality and rebranding

This project does not reproduce or depend on proprietary game assets or branding. It uses procedurally generated characters, original fictional locations, original presentation, and generic open-world systems.

## Next-Gen Character & Graphics System

The game includes a procedural anatomical character and PBR graphics pipeline featuring:

- **High-res sculpted facial geometry** with recessed eye sockets, defined nasal bridge/nostrils, cheekbones, jawline, and anatomical neck/ears
- **True 3D glossy eyeballs & animated eyelids** (`MeshPhysicalMaterial` clearcoat, radial iris textures, eye gaze tracking/saccades, and 3D blinking eyelids with eyelashes)
- **Subsurface-scattering (SSS) skin shading & tangent-space normal maps** (micro-pores, lip creases, forehead lines, and sebum roughness variation)
- **Multi-layered 3D hair & facial stubble**
- **Procedural HDRI coastal environment** with **Dynamic Time-of-Day & Monsoon Rain (`T`)**
- **Interactive Street World**: ATMs, Sprunk vending machines, burger carts, ocean benches, payphone Hustle Contracts with 3D sky beacons, Wanted Heat stars, and Synthwave Radio (`M`)

## Controls

| Key | Action |
| :--- | :--- |
| `W` `A` `S` `D` / Arrow Keys | Move or steer |
| `Shift` | Sprint |
| `F` / `E` | Enter or exit vehicles |
| `Space` | Handbrake |
| `H` | Horn |
| `C` | Change camera |
| `Mouse drag` | Look around (or orbit 360° in Face Inspector) |
| `R` | Restart stage |
| `Esc` | Pause |
| `X` | Interact (ATMs, Vending, Payphone Hustles, Benches, NPCs) |
| `Q` | 3-hit melee punch / kick combo |
| `Z` | Emote |
| `B` | Toggle Aviator Sunglasses |
| `U` | Toggle 360° Face Inspector (`1`–`4` expressions, Scroll zoom) |
| `T` | Cycle Time-of-Day & Rain Weather |
| `M` | Toggle Neon Wave FM Synthwave Radio |

## Running locally

```bash
python3 -m pip install -r requirements.txt
python3 gta_agent.py
```

## Disclaimer

Neon Coast is an independently developed inspired sandbox and is not affiliated
with, endorsed by, or a copy of any commercial game or franchise.

## Downloads
The existing v1.0.0 release uses older ViceCity filenames and predates the current Neon Coast source. Use the source instructions above for the current code; a refreshed packaged release is pending verification.

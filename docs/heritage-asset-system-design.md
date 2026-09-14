# DEENHA Heritage Asset System

## Goal

Build a reusable visual asset library for Songket, Parang, Lombok, Kawung, and Borneo. Videos are downstream outputs, not the primary production unit. Seedance animates approved visual assets; Kimi K3 writes website captions only after visual approval.

## Existing source of truth

`src/data/worldSeries.ts` currently maps six gallery images for each heritage series. Product variants in `scripts/upload_heritage_series.js` provide three to four additional product references per series. `public/proto/img/*.jpg` remains secondary visual direction, not identity source.

## Asset hierarchy

Each heritage receives an asset bible, approved references, stills, motion clips, posters, and manifest:

```text
heritage/{slug}/
  references/
  stills/{scarf-form,hijab-style,character,textile,micro,environment,motion}/
  videos/
  posters/
  metadata/
```

The asset bible records visible motif, palette, material behavior, folds, lighting, modest styling, allowed context, and forbidden additions.

## Production matrix

Generate seven categories with six candidates each per heritage:

1. Scarf/form: flat, draped, folded, floating, resting, silhouette.
2. Hijab styling: frontal, three-quarter, profile, shoulder drape, layered, walking.
3. Character/editorial: portrait, waist-up, full body, seated, walking, looking away.
4. Textile behavior: hanging, folding, breeze, light catch, soft stretch, layered cloth.
5. Macro/detail: weave, motif crop, border, fold shadow, thread highlight, grazing light.
6. Environment: dark gallery, window light, neutral architecture, shadow wall, stone/wood, studio.
7. Motion/transition: reveal, push-in, turn, edge pass, pull-back, stable end frame.

This produces 42 still candidates per heritage, 210 total. After review, produce approximately seven motion clips per heritage, 35 total. Generate in batches, beginning with Songket as pilot, then replicate the validated system for Parang, Lombok, Kawung, and Borneo.

## Tool responsibilities

- Higgsfield: master character, Soul ID where needed, wardrobe/hijab variations, still exploration, and storyboard frames.
- Seedance: image-to-video animation of approved stills; slow fabric movement, camera motion, and transitions. Do not use it to invent textile identity.
- Website: renders typography, captions, progress, and CTA. Video contains no text or logo.
- Kimi K3: consumes final visual descriptions and outputs constrained bilingual JSON captions last.

## Reference policy

Never feed all assets into one generation. Select references by shot purpose:

- Hijab: character + scarf + styling + lighting.
- Macro: two or three textile references + color + light.
- Editorial: character + scarf + pose + environment.
- Motion: one approved still + textile detail + motion direction.

The same master character must anchor all five heritage series. Each output is marked `draft`, `review`, `approved`, `rejected`, or `final`.

## Acceptance gates

Reject any output when motif, color, textile identity, face, hands, scarf proportions, or wardrobe drift. Also reject text, logo, watermark, hard cuts, fast camera motion, random cultural props, invented symbols, excessive glitter, and generic advertising imagery.

Approve a heritage only when it has 42 reviewed still candidates, selected hero/detail/model references, seven usable motion clips, posters, and a complete manifest. Scale resolution only after motion and identity pass at preview quality.

## Future website data shape

Extend the current `image`, `video`, and `gallery` fields with categorized assets:

```ts
assets: {
  references: string[];
  scarfForm: string[];
  hijabStyles: string[];
  characterShots: string[];
  textileDetails: string[];
  macroShots: string[];
  environments: string[];
  motionClips: string[];
  posters: string[];
}
```

This keeps asset production independent from page layout and lets each page select the right visual by role.

## Delivery order

1. Audit and label existing references.
2. Complete Songket asset bible and master character.
3. Generate, review, and approve Songket still matrix.
4. Animate approved Songket stills in Seedance.
5. Validate naming, manifest, and website mapping.
6. Repeat for Parang, Lombok, Kawung, and Borneo.
7. Write Kimi K3 caption prompt against final asset metadata.

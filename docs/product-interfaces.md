# Product reconstructions

The portfolio ships local, interactive examples of ten interfaces. Original services, credentials, customer data and accounts are not required. Artist and product names on reference material belong to their owners. Source-language text inside a historical sample remains part of that sample. Controls, captions, diagrams and case descriptions use the selected portfolio language.

| Product | Source interface | What the demo shows |
| --- | --- | --- |
| LogicDuo | HomeLandingShell and HomePageClient | Instrument search, watchlist upload area and a topic prompt |
| Logic Lobster API | ResearchBlog and the developer API reference | Research article, event-engine figure and an endpoint index with sample JSON |
| ForeArena | V2Home, market schedule and subscriptions | Instrument selection, weekly briefing and distribution of agent views |
| Councia | V2Home and Runtime V3 reports | Question composer, model roster, open-ended reports and verifiable predictions |
| Video Workbench | Video workbench landing page and sample film assets | Select a style and step between actual frames from its film |
| Cover Studio | Cover landing page and creative workspace | Compare source references, an example result and the brief in a separate workspace |
| Vibe Coding | Product, library and template catalog | Switch template previews in stacked browser frames and compare the example categories |
| Chord Analysis | Workspace and multi-track result player | Follow the example playhead and compare original mix, stems, solo and chord views |
| PPT Studio | PPT Maker landing page and native master library | Choose a deck and inspect multiple slides from its actual example package |
| genchi.news | AskHero and Discover | Switch between the notice cards and the ticket calendar using illustrative dates |

LobeHub provides the local model icons. Its license is in `public/work-samples/agents/LICENSE.txt`. Original presentation samples retain the license in `public/work-samples/slides/LICENSE.txt`.

## Engineering diagrams

Each case renders an inline interactive layered architecture SVG (`src/components/portfolio/diagrams/EngineeringPlate.tsx`) driven by `atlas.ts` and `implementation.ts`. Subsystems are grouped into containers, nodes are color-coded by role (`input`, `process`, `model`, `store`, `gate`, `out`), and every node across all ten products exposes a localized implementation note, Input/Output contract, and tech stack badge.

Validate the architecture atlas and I/O specifications with:

```sh
node --test tests/engineering-maps.mjs
```

The chord diagram traces the data used in playback. Its branches describe data dependencies. The audio worker can run the instrument transcriptions consecutively.

| Diagram detail | Owning implementation in the tool hub |
| --- | --- |
| Six stems, sum of five non-vocal stems, 44.1 kHz input | `music-skill-packages/music-workbench/code/separation.py` and `pipeline.py` |
| Piano, guitar and bass checkpoints, percussion conversion and quiet tracks | `music-skill-packages/music-workbench/code/pipeline.py` and `midi_worker.py` |
| Backing-track input to the full-song SheetSage2/MERT model, source and duration validation | `server/chord-analysis/pipeline.py` and `audio/local_f.py` |
| Timestamped events converted into labeled intervals, delivery requirements | `server/chord-analysis/audio/sheetsage.py` and `required-f.mjs` |
| Internal MIDI chord estimate and its beat grid | `server/chord-analysis/read_midis.py`, `model/calibrate_beats.py` and `model/recognize_chords.py` |

# Spec: Start screen

## Scope

The first scene when a player opens Frontlines. Navigation and gameplay are not
defined by this spec.

## Requirements

- On initial load, show the title **Frontlines** centred in the game viewport.
- Keep the game viewport in its original aspect ratio when the browser window is
  resized. The title stays centred within the game viewport.

For the rendering decision, see [ADR-0001](../adr/0001-project-foundation.md).

## Verification

Open the game using the local command in [README.md](../../README.md). Verify that
the title appears centred on initial load. Resize the browser from a landscape
window to a narrow portrait window without reloading. Verify that the game is
letterboxed as needed and the title remains centred, not stretched or clipped.

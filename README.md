# DEAD COUNTY — Alpha 0.1.0
Original isometric offline survival prototype for iOS and Android. All graphics are geometric primitives; no Project Zomboid assets are included.

## Run locally
Requires Node.js 22.13+ and a compatible Expo Go app on your phone.

```sh
npm install
npx expo install --fix
npm test
npx expo start
```
Scan the QR code on the same network. If LAN fails, try `npx expo start --tunnel`. If Expo Go reports an SDK mismatch, check https://expo.dev/go.

## Controls
Hold the diagonal arrows to walk. Stand next to a supply crate and tap SEARCH. Tap an inventory item to consume it; ATTACK strikes adjacent zombies. Pause stops the simulation; a new survivor can be started after death. The game automatically stores progress about every two seconds during play. Four houses, seven zombies, a 20×20 tile map. No multiplayer, crafting, vehicles, or audio in this prototype.

## Expo EAS preview build
After confirming Expo Go runs and installing dependencies, log into your Expo account. Set unique iOS and Android identifiers in app.json if necessary.

```sh
npx eas-cli@latest login
npx eas-cli@latest build:configure
npx eas-cli@latest build --profile preview --platform ios
```
An internal iOS build requires Apple signing/provisioning and a registered device; follow EAS prompts. For Android, use `--platform android`. The package does not contain credentials or a linked EAS project ID. No remote build or publishing was performed. Engine tests were run using Node; native UI and performance were not verified on hardware.

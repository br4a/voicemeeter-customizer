# VoiceMeeter Customizer

<h3 align="center">Your mixer. Your colours. Your vibe. 🎨🔥</h3>

<p align="center">
  <img src="https://img.shields.io/badge/runs%20in-your%20browser-ff2bd6?style=for-the-badge" alt="Runs in your browser">
  <img src="https://img.shields.io/badge/Voicemeeter-Banana%20%7C%20Potato-9d4edd?style=for-the-badge" alt="Banana and Potato">
  <img src="https://img.shields.io/badge/install-one%20click-39ff14?style=for-the-badge&labelColor=1a1a1a" alt="One-click install">
  <img src="https://img.shields.io/badge/price-free-e8b923?style=for-the-badge" alt="Free">
  <a href="https://github.com/br4a/voicemeeter-themes/discussions/categories/show-and-tell"><img src="https://img.shields.io/badge/community-themes-46c48c?style=for-the-badge" alt="Community themes"></a>
</p>

Build your own Voicemeeter look right in your browser. Pick your colours, choose the knobs, and see it live on **your own Voicemeeter**. ✨

<h2 align="center"><a href="https://br4a.github.io/voicemeeter-customizer/">▶ Open VoiceMeeter Customizer</a></h2>

<h3 align="center">🌍 <a href="https://github.com/br4a/voicemeeter-themes/discussions/categories/show-and-tell">Community themes</a>: find themes people made, and share yours</h3>
<p align="center">The project is brand new, so there may not be many themes there yet.<br>Didn't find one you like? Make your own and be one of the first to share it! :)</p>

<p align="center">Want ready-made themes with a one-click installer? See <b><a href="https://github.com/br4a/voicemeeter-themes">VoiceMeeter Themes</a></b> (12 themes for Standard, Banana and Potato).</p>

<p align="center">Prefer to use it offline? Download <b><a href="https://github.com/br4a/voicemeeter-customizer/releases/latest/download/VoiceMeeterCustomizer.zip">VoiceMeeterCustomizer.zip</a></b>, extract it and open <code>index.html</code>.</p>

![Pick colours, change the knobs, download your theme](docs/demo.gif)


## What you can do

- **See your own Voicemeeter:** press `Win` + `Shift` + `S`, select the Voicemeeter window and press `Ctrl` + `V` in the studio. Your Voicemeeter is recoloured live while you edit.
- **Pick every colour:** background, panels, text and six accent colours (buttons, faders, meters, routing buttons...).
- **Choose the fader knob shape:** round or square, with adjustable corner roundness.
- **Make faint labels easier to read** (Bass, Treble, Delay...).
- **Add your own pictures:** click **+ Add image** or **+ Add banner** on the preview. Bright pictures are dimmed automatically so the controls stay visible.
- **Clean style:** removes the divider lines for a minimal look.
- **Section titles:** fade them out, make them brighter or give them any colour.
- **Start from a ready theme** (Inferno, Synthwave, Gold Rush and 9 more) or hit **🎲 Random**.
- **Download** a ready-to-install zip for both Banana and Potato, with a one-click installer inside.

## 🖼️ Your own pictures

Click **+ Add image** or **+ Add banner** right on the preview and pick a picture. Each spot shows its best size.

![Add your own pictures](docs/pictures.gif)

| Spot | Size (Potato) | Size (Banana) |
|---|---|---|
| Channel panels (Position, Voice, Modulation) | 144 × 127 | 144 × 127 |
| Top banner | 420 × 40 | 440 × 42 |
| Corner banner | 180 × 60 | 92 × 74 |

![Right-click the panel to change the picture](docs/right_click.gif)

> [!IMPORTANT]
> **Known issue: the same picture shows on all 5 channels.** This is how Voicemeeter itself works, not a bug in the Customizer. Voicemeeter draws every channel's pan panel from the picture of its mode, so all channels in **Voice** mode show the Voice picture.
> **Right-click** a channel's panel in Voicemeeter to switch it to **Position** or **Modulation** and show a different picture (up to 3 different pictures).
> A way to give each channel its own picture may come in a future update.

## Using your theme

Everything you need is in the zip you download. Nothing else to install. ✨

1. Extract the zip (right-click > **Extract All**).
2. Double-click **`VoiceMeeterThemes.exe`** (or `Install.bat`).
3. Your theme is already selected in **My themes**. Press **Apply** and click **Yes**. Done! 🎉

Your theme stays in **My themes** for next time. Want to show it? Press **Share my theme** in the app and post it on the [community page](https://github.com/br4a/voicemeeter-themes/discussions/categories/show-and-tell) 🌍. You can also **Add theme** there to try themes other people made.

Your original Voicemeeter files are never changed, and **Uninstall** puts everything back.

> [!NOTE]
> **Where is your Voicemeeter?** The installer finds Voicemeeter in its default folder (`C:\Program Files (x86)\VB\Voicemeeter`) or in the folder you picked when you installed it. It can't find it if you **moved** the Voicemeeter folder yourself after installing, or if you use a **portable copy** (copied, not installed). In that case, install Voicemeeter again in the folder you want.

> [!NOTE]
> Windows may say "Windows protected your PC" because the installer is not code-signed. Click **More info** > **Run anyway**.

Something not working as expected? Check the [known issues](https://github.com/br4a/voicemeeter-themes#-known-issues).

## License

© 2026 br4a. Released under the [MIT License](LICENSE).

> [!IMPORTANT]
> This project is **not an official VB-Audio release**. It is not affiliated with, endorsed by or supported by VB-Audio Software.

| Component | Owner | License |
|---|---|---|
| VoiceMeeter Customizer | [br4a](https://github.com/br4a) | MIT |
| VoiceMeeter Chroma mod (included in the installer, unmodified) | [emkaix](https://github.com/emkaix/voicemeeter-chroma) | GPL-3.0 |
| Voicemeeter, its name, logo and user interface | [VB-Audio Software](https://vb-audio.com) | All rights reserved by VB-Audio |
| Example pictures in the demo GIFs (Jujutsu Kaisen artwork) | Gege Akutami / Shueisha | Not covered by the MIT License. Shown only to demonstrate the pictures feature. All rights reserved by their owners |
| Pictures you add to your own theme | You | They stay yours. Only use pictures you are allowed to use |

# Pebble Says · Many ways to be heard

**[Open Pebble](https://pebblesays.xyz/)** · [Handbook](https://pebblesays.xyz/handbook.html) · [Public beta and migration](docs/LAUNCH.md)

**Your message. Your way.**

[Project handbook](docs/README.md) · [Family guide](docs/GUIDE.md) · [Why Pebble?](docs/STORY.md) · [Design history](docs/HISTORY.md) · [Support](docs/SUPPORT.md)

Free AAC for people who need another way to communicate thoughts, feelings or needs, and for the caregivers who support them. Point, compose, type, draw, show or speak. No account, subscription, ads or paid communication features.

**Public beta · Pebble 6.2.** Test on the intended device before relying on it. Keep a familiar backup communication method. Help me does not contact emergency services. This project makes no diagnostic or treatment claims.

Choose **Body → Head → Hurts → A lot** to build “My head hurts a lot.” Use **Speak** at any step. **Phrase packs** plays a single starter or saved phrase with session permission. Personalisation stays in this browser.

## Try one conversation

Someone selects **Still angry**, then **More time**. They have made a clear request even if their feelings have not changed. Give them time, check the meaning if needed and leave room for correction. [See more communication examples](docs/PRACTICE.md).

## Support Pebble

[Read the AAC guide](https://pebblesays.xyz/about.html) or [help keep Pebble free](https://pebblesays.xyz/about.html#support). You can share the board, suggest an accessible improvement or contribute code. Every feature remains free.

## Start
Use Node 24, npm and Python 3. From a clean checkout run:

    npm ci
    npm test
    node prepare.mjs
    python3 source.py
    npm run build
    npm start

Open the URL that serve prints. npm start retrieves serve via npx. For development run npm run dev. The installed offline experience requires the production build at a dedicated HTTPS origin or localhost. Deploy the contents of out at the origin root. The GitHub project subpath layout is unsupported. Do not open index.html via file://. Never use the source zip for personal board backup.

## Find your way
- [Family guide](docs/GUIDE.md)
- [Decisions, system boundaries and traceability](docs/ENGINEERING.md)
- [Product model, evidence and continuity](docs/PRODUCT.md)
- [Risk review and release gates](docs/RELEASE.md)
- [Accessibility](ACCESSIBILITY.md) · [Privacy](PRIVACY.md) · [Security](SECURITY.md)
- [Contributing](CONTRIBUTING.md) · [Changes](CHANGELOG.md) · [Attribution](NOTICE) · [GPLv3](LICENSE)

Metadata and labels for third-party icons are credited in public/credits.txt and licenses/. Earlier models, test logs and the v3 manual describe historical releases. The current guide replaces earlier instructions. The [historical archive](docs/README.md#historical-documents) includes manuals, models, early requirements, the initial audit and a v3 source snapshot.

## Stewardship

Created by Muhammad Ardhin, PMP, CTT+, CPACC, with ChatGPT by OpenAI. The official project is free forever. See the [operator guide](docs/OPERATIONS.md) and [licence](LICENSE) before distributing a build.

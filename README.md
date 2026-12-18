# keykit

[![tests](https://github.com/XhienLee/keykit/actions/workflows/tests.yml/badge.svg)](https://github.com/XhienLee/keykit/actions/workflows/tests.yml)

The files that Sealkey, Stashkey, Sendkey, Dropkey and Stampkey have in common: the locking code, the word list, the browser helpers, the shared PHP library and the styles. They live here so a fix is made once.

Each app keeps **its own copy** of the files it uses, so it still runs as plain files on ordinary shared hosting with no build step. keykit only sends the copies.

## Which app keeps what

| Files | Apps |
| --- | --- |
| `js/core.js`, `js/format.js`, `js/key.js`, `js/words.js`, `vendor/libsodium/`, `tests/helpers.mjs` | all five |
| `js/keypair.js` | Sealkey, Dropkey, Stampkey |
| `family/lib.js`, `family/ui.js`, `family/family.css`, `css/app.css` | Stashkey, Sendkey, Dropkey, Stampkey |
| `family/lib.php` | Stashkey, Sendkey, Dropkey |

`keykit.manifest` is the full list, one file per line. Anything that is not in it belongs to the app, for example Sendkey's `js/note.js` or Sealkey's `css/app.css`.

**Do not edit a shared file inside an app.** The next update overwrites it. Change it here instead.

## Changing a shared file

1. Edit it here and run `node --test tests/*.test.mjs`.
2. Push a version tag, for example `v1.1.0`.
3. The **Send the shared files to the apps** workflow runs the tests, copies the files into each app, runs that app's fast tests (`tests/*.test.mjs`, and `tests/api.php` where it exists) and commits to the app's `main` branch. An app that already has the same files is left alone. An app whose tests fail gets nothing, and the other four still go through.

You can also start it by hand from the Actions tab (Run workflow).

The workflow needs one secret, `KEYKIT_SYNC_TOKEN`: a fine-grained personal access token limited to the five app repositories, with **Contents** set to read and write. Add it under Settings, Secrets and variables, Actions.

To copy the files by hand instead:

```
./sync.sh sendkey ../sendkey
```

## Adding an app

Add its name to the lines of the files it keeps in `keykit.manifest` and to the `app:` list in `.github/workflows/send-updates.yml`.

## Tests

```
node --test tests/*.test.mjs
```

They cover the locking format, the keys and word list, and that every shared file is in the manifest.

## License

MIT License ([LICENSE](LICENSE)), the same as the apps.

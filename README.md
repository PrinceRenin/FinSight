# FinSight

Track your expenses. Gain better insights. Keep everything local.

FinSight reads your bank statements and shows where your money goes: spending, trends, daily closing balances, category
budgets, a forecast, your income tax (India) and a map of where you paid. It runs on Windows and everything stays on
your PC, encrypted with your passcode.

It reads CSV, Excel and PDF statements, including State Bank of India, Standard Chartered, Canara and ICICI, and PhonePe
and Google Pay exports.

**[Download page](https://princerenin.github.io/FinSight/)** · **[All releases](https://github.com/PrinceRenin/FinSight/releases)**

## Install
1. Download `FinSight_<version>_x64-setup.exe` from the [latest release](https://github.com/PrinceRenin/FinSight/releases)
   and run it. It installs for your Windows account only and needs no admin rights.
2. Windows may warn about an "unknown publisher", because the installer isn't code-signed yet. Click **More info**,
   then **Run anyway**.
3. On first launch, create a passcode and store the **recovery key** somewhere safe. It is shown only once.

Windows 10 or 11, 64-bit.

- **Updating:** run the newer installer. When it says FinSight is already installed, choose **Do not uninstall**:
  it updates in place and keeps your data.
- **Updating from 0.4.0 or older:** choosing *Uninstall before installing* there deletes your data, because those
  versions' uninstaller removes it. Choose **Do not uninstall**, or first make a move file in
  **Settings → Move to another computer**.
- **Uninstalling keeps your data** (from 1.0.0) unless you tick **Delete the application data** in the uninstaller.
- **Checking your download:** each release lists the installer's SHA-256. In PowerShell:
  `Get-FileHash .\FinSight_<version>_x64-setup.exe`.

## Privacy
- **No account, no cloud.** There is no FinSight server, no sign-up and no tracking.
- **Encrypted.** Your data is encrypted on disk and opens only with your passcode or recovery key.
- **Off until you turn it on:**
  - AI help: category suggestions send only transaction descriptions; tax suggestions send only rounded totals.
  - Street maps: map pictures come from OpenStreetMap.

## Feedback and security
- Found a bug or a statement that isn't read correctly? [Open an issue](https://github.com/PrinceRenin/FinSight/issues).
  Describe it, but never attach a real statement or screenshots of your data.
- Security problems: see [SECURITY.md](SECURITY.md).

## About this repository
This repository holds the download page (`docs/`, served by GitHub Pages) and the releases. The app's source code
isn't published here. Releases are built and published by an automated workflow.

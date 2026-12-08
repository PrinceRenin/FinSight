# Security

FinSight handles bank statements, so security problems matter a lot. Thank you for reporting them.

## Reporting a problem
Report it privately: open the **Security** tab of this repository and choose **Report a vulnerability**. Please
don't open a public issue for security problems.

Include:
- the FinSight version (Settings shows it, or the installer's name);
- what you found and how to reproduce it.

Never include real bank statements, passcodes, recovery keys or other personal data. Made-up data is enough.

## Supported versions
Only the latest release receives fixes. Update by running the newest installer over the installed app.

## Checking a download
Each release lists the installer's SHA-256. Compare it with yours before running the installer:

```powershell
Get-FileHash .\FinSight_<version>_x64-setup.exe
```

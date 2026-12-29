<p align="center"><img src="icon.png" alt="ShopPOS application icon" width="96"></p>

<h1 align="center">ShopPOS 1.5 — Offline Edition</h1>
<p align="center"><strong>Your entire shop. One simple POS.</strong></p>
<p align="center">
  <a href="https://hassan538008.github.io/shoppos/">Official website</a> ·
  <a href="https://hassan538008.github.io/shoppos/app.html">Open Web POS</a> ·
  <a href="#download">Download</a> ·
  <a href="#getting-started">Getting started</a> ·
  <a href="#support">Support</a>
</p>

ShopPOS is a free-to-use point-of-sale and inventory workspace developed by **Hassan Chand** for retail shops and small businesses. It brings billing, catalog management, stock, purchases, suppliers, customers, expenses and reports into a consistent interface on Android, Windows and the web.

Version 1.5 is the **Offline Edition**. No developer activation code, subscription, demo account, built-in sample catalog or hosted sign-in is required. Create a new device-local shop profile and start with an empty workspace. The web application is hosted on GitHub Pages; it does not depend on the previous ChatGPT-hosted service.

> **Important:** Each device, app installation or browser profile maintains its own local account and shop data. Use JSON backup/export and restore to move records. There is no automatic cross-device synchronization or centralized account recovery. Protect your device and maintain regular backups.

## Contents

- [Download](#download)
- [Features and workflows](#features-and-workflows)
- [Screenshots](#screenshots)
- [System requirements](#system-requirements)
- [Installation and upgrades](#installation-and-upgrades)
- [Getting started](#getting-started)
- [Checkout and receipt printing](#checkout-and-receipt-printing)
- [Data and backups](#data-and-backups)
- [Privacy and account access](#privacy-and-account-access)
- [Frequently asked questions](#frequently-asked-questions)
- [Release information](#release-information)
- [Support](#support)

## Download

| Platform | Official release | Notes |
| --- | --- | --- |
| Android | [ShopPOS 1.5 APK](https://hassan538008.github.io/shoppos/ShopPOS-1.5.apk) | Signed Android app, API 23+ |
| Windows | [ShopPOS Windows 1.5 setup](https://hassan538008.github.io/shoppos/ShopPOS-Windows-1.5-Setup.exe) | Windows x64; Edge WebView2 runtime |
| Web | [Open ShopPOS in a browser](https://hassan538008.github.io/shoppos/app.html) | No installer; first online visit required |
| Complete distribution | [Public release ZIP](https://github.com/hassan538008/shoppos/blob/main/ShopPOS-1.5-Public-Release.zip) | Download the ZIP from GitHub's file page |
| Integrity | [SHA-256 checksums](SHA256SUMS.txt) | Compare downloaded APK/EXE with the published checksums |

Official product page: **https://hassan538008.github.io/shoppos/**

Do not download modified installers from unofficial mirrors. The Android package retains the original signing certificate. The Windows installer is not Authenticode-signed. Inspect warnings and verify the publisher source and checksum before installation.

## Features and workflows

| Area | Capabilities |
| --- | --- |
| Dashboard | Review today's sales, recorded orders, inventory, customers, low stock and shop summary. |
| POS / New Sale | Search or scan barcode/SKU, browse products, build and hold carts, select customer and payment method, apply discounts/tax, complete recorded sales. |
| Sales & invoices | Review recorded transactions, invoice details, orders and receipt layouts. |
| Products & inventory | Maintain products, prices, purchase cost, quantities, categories, stock movements and low-stock alerts. |
| Purchases & suppliers | Record purchases and supplier records; monitor the associated stock changes. |
| Customers & returns | Maintain customer records, inspect sales and record eligible returns/refunds. |
| Shop operations | Expenses, staff records/role labels, shifts, discounts, payment methods, taxes and shop profile. Role labels are not a centralized staff authentication system. |
| Reports & analytics | Review recorded sales, cost of goods, expenses, estimated profit, payment breakdowns and CSV exports. |
| Receipt printer | Configurable 58 mm / 80 mm thermal layouts; Android Bluetooth Classic ESC/POS or compatible system printing. |
| Data & backups | Export shop data as JSON; restore a backup to a local profile; CSV exports where available. |
| Account | Local registration, password verification, separate account storage, session handling and password changes. |

ShopPOS records payment methods; it does not process bank/card/mobile-wallet transactions or provide a payment gateway. It is not a certified tax or statutory accounting system. Verify local tax, receipt and record-retention requirements independently before commercial use.

## Screenshots

The following are actual product interface previews from an earlier build with illustrative sample records. Version 1.5 starts with an empty catalog and no demo account.

| Dashboard | Billing / POS |
| --- | --- |
| ![ShopPOS desktop dashboard preview](shoppos14-dashboard.jpg) | ![ShopPOS checkout preview](shoppos14-pos.jpg) |

| Products and inventory | Reports |
| --- | --- |
| ![Product management preview](shoppos14-products.jpg) | ![Reports preview](shoppos14-reports.jpg) |

<details><summary>Mobile interface preview</summary>
<p align="center"><img src="shoppos14-mobile.jpg" alt="Responsive Android/mobile POS preview" width="300"></p>
</details>

## System requirements

| | Android | Windows | Web POS |
| --- | --- | --- | --- |
| Operating system | Android 6.0+ (API 23) | Windows 10/11 x64 | Modern supported OS |
| Runtime | Updated Android System WebView | Microsoft Edge WebView2 Evergreen Runtime | Recent browser supporting Web Crypto and local storage |
| Recommended resources | 2 GB RAM, 100 MB free storage | 4 GB RAM, 200 MB free storage plus WebView2 | 4 GB RAM on desktop |
| Internet | Download and check updates | Download/setup and updates | First visit and updates; offline operation requires successful caching |
| Printer | Compatible paired Bluetooth Classic ESC/POS or Android print service | Compatible printer with Windows driver | Compatible system/browser print service |

These are recommended starting configurations, not performance or hardware-compatibility guarantees. Test actual hardware before using the application at a live counter.

## Installation and upgrades

### Android

1. Download the official signed APK.
2. Verify its SHA-256 checksum if possible. If Android requests installation permission for the chosen browser/file manager, review the source carefully.
3. Open ShopPOS and create your local shop account.
4. To update, export your shop backup first and install the newer signed APK over the existing app without uninstalling it. The package ID is `com.shoppos.hassan`.
5. Use **About ShopPOS → Check for Updates** when online. The release manifest is [version.json](version.json).

### Windows

1. Use a supported 64-bit Windows 10/11 computer; install Microsoft's WebView2 Evergreen Runtime if it is missing.
2. Download the setup EXE from the official site, verify its checksum, then run it. It is not Authenticode-signed.
3. Open the ShopPOS application, create your local account and configure the store.
4. For updates, close the app and back up your records before running the latest setup.

### Web

Open [Web POS](https://hassan538008.github.io/shoppos/app.html) in a current browser. Register a local account and use the same browser/profile on subsequent visits. An installed/cached PWA can continue to work offline after the necessary assets have been cached, subject to browser storage policies. Avoid private browsing and clearing site data if you need to retain records.

### Upgrading from 1.4 or earlier

**Back up first.** Earlier builds may use a different account/service or origin. Export a usable shop JSON backup from the old version before changing anything. Register a new local profile in 1.5 and restore the backup. The new version does not automatically recover previous cloud accounts or migrate data across browser origins. Keep the original backup until stock, transactions and totals have been checked.

## Getting started

1. **Register:** select Create your shop account. Enter your name, shop name, email and a password of at least 12 characters. Registration is local; the email is an identifier, not an email-verified online identity.
2. **Configure:** set your shop profile, currency (the UI is oriented toward PKR), payment methods, taxes and receipt settings.
3. **Add stock:** create categories and products with names, SKUs/barcodes, sale price, purchase cost, stock and low-stock threshold. Record purchases/adjustments when appropriate.
4. **Create a sale:** select POS / New Sale, search or scan a product, add quantities to the cart and select the payment method. Confirm price, discount, tax and totals.
5. **Print or review:** open the invoice/receipt and print with your configured printer if available. Review sales and inventory after the transaction.
6. **Maintain:** record expenses, purchases and returns; review reports and export backups regularly.

## Checkout and receipt printing

Open **Settings → Printer Setup** (or Printer Setup in All Modules).

- Choose **58 mm** for small thermal rolls or **80 mm** for wider receipts.
- **Android Bluetooth:** pair a supported Classic ESC/POS printer through Android settings, grant Bluetooth permission, choose the paired printer, and print a test receipt.
- **System printing (Android, Windows or web):** use a supported print service/driver, select the printer in the print dialog, configure the proper paper size and scaling, then test.
- USB, network and Bluetooth connection support depends on the OS driver/service and actual hardware. BLE-only printers and proprietary protocols may not work with the Android Classic ESC/POS path.
- Verify totals, paper width, margins, cutting and character display on your exact printer. Physical printer testing is pending for this release.

## Data and backups

- Shop records live on the device/browser profile. Accounts on the same installation get separate storage namespaces.
- Open **Data & Backup → Download Backup** to create a JSON file. Keep at least one protected copy outside the device.
- To move data to another device: create a local account there, back up any records already present and select **Import Backup**. Restoring replaces the selected profile's shop records; it is not a merge or live sync.
- Validate products, counts, invoices and totals after restoring. Never import an unknown or untrusted backup.
- CSV export is intended for inspection, spreadsheets and reporting; use JSON backups for restoration.
- Uninstalling the app, clearing browser/site data or losing the device may erase records. Export before updating, resetting or transferring.

## Privacy and account access

ShopPOS 1.5 is local-first and does not send shop records to a remote database or third-party analytics service. It uses local password verification and browser/device storage. The password verifier is salted; the application is not a full disk encryption or hosted identity solution. Shop records and exported JSON backups are not encrypted by ShopPOS. Anyone with appropriate access to the device/profile can potentially access local files or records.

Use a unique password, protect the OS account, lock your device, enable device encryption where available, and store backups securely. Do not share actual customer or shop data in public issues. This release does not provide server-side email verification, online password reset, remote account administration, or automatic synchronization.

## Frequently asked questions

**Is ShopPOS free?** Yes. Version 1.5 is free to use and does not request a developer activation code or a paid license activation.

**Is this an online or a cloud POS?** The web entry point is hosted on GitHub Pages. Shop management and account records are local. No cloud database is required.

**Can several devices share a live balance?** No. Transfer using exported backups. Concurrent changes on separately used devices are not reconciled automatically.

**Will the example products appear when I register?** No. New profiles begin with empty shop records; screenshot examples are illustrative.

**Can I recover a forgotten account password using my email?** No remote reset service is included. Keep a safe backup and contact support for general guidance.

**Can I use a 58 mm printer?** The UI provides 58 mm receipt formatting; test compatible printer connections and drivers before use.

**Why does Windows show a warning?** The EXE is unsigned by Authenticode. Verify the official source and checksum, and review your system's security warning.

**Can the app process card payments?** It records the selected payment method in your own records; external payment processing is not included.

**What is the difference between the public and private repositories?** This repository distributes the public site, browser assets and installers. The developer's editable cross-platform source and build materials are maintained separately in a private repository. Browser-delivered JavaScript is naturally inspectable. Free use is not a declaration that the whole source is open source or a grant to redistribute it.

## Release information

- Version: **1.5.0** (Android version code 15)
- Platform release: Android, Windows x64, Web POS / PWA
- Distribution: GitHub Pages and this public repository
- Local registration and clean workspace; removed developer activation and previous remote login/sync dependency
- Verified package checksums and retained Android signing certificate
- Automated functional tests covered account registration, invalid/duplicate sign-in, account isolation, empty workspace, route rendering, product addition, checkout totals, stock changes, backup validation and password change
- Live website, version manifest and public downloads were verified; physical Android/Windows installation and printer compatibility require actual-device testing
- Known limitation: no cloud sync, no remote password recovery, no payment processing and no legal fiscal certification. Always back up and test before live deployment.

[Version manifest](version.json) · [Checksums](SHA256SUMS.txt) · [Report an issue](https://github.com/hassan538008/shoppos/issues)

## Support

**Hassan Chand** — Developer, ShopPOS  
Phone / WhatsApp: **+92 324 3791034** (03243791034)  
Email: [hassanchand7896@gmail.com](mailto:hassanchand7896@gmail.com)  
Website: [ShopPOS official website](https://hassan538008.github.io/shoppos/)

For issue reports, include ShopPOS version, OS and runtime version, affected module, steps to reproduce, expected/actual behavior and a screenshot with all personal or shop data removed. Include printer model and connection method for printing issues. Do not send passwords, signing files or unredacted backups.

<p align="center"><strong>Built for everyday retail. Developed by Hassan Chand.</strong></p>

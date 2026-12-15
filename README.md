# Songuo Photo Sync | Family Photo NAS & Wireless Transfer

English · [简体中文](README.zh-CN.md)

**Back up phone photos to a home NAS over Wi-Fi. Keep each family member’s photos organized, searchable, and easy to share between phones, iPad, and computers.**

Songuo Photo Sync (松果快传) is built for family photo and video backup. Backups and direct transfers use the original files without compression or re-encoding, preserving image quality and information already embedded in each file. Mobile devices can back up to a computer running Songuo, an NAS/SMB share, WebDAV, FTP/FTPS/SFTP, connected USB storage, or S3-compatible object storage. Two phones with Songuo installed can transfer original photos directly over Bluetooth without a desktop client; phones, iPad, and computers can also share media.

> This repository contains the product page and user information. Client installers are published separately on the [official download page](https://songuo.motoagent.net/downloads.html).

[Open the bilingual product page](index.html) · [Official website](https://songuo.motoagent.net/) · [Downloads](https://songuo.motoagent.net/downloads.html) · [Official help](https://songuo.motoagent.net/b51820d6f1d2bfb7dbf7eec8d0974817a/help)

## How Songuo keeps family photos together

The illustration shows common ways to back up phone photos to a home NAS or computer and transfer pictures directly between a phone and iPad. It was generated with MotoAgent and is a scenario illustration, not a client screenshot. Available options depend on the current client.

<p align="center">
  <a href="assets/diagrams/photo-backup-flow.jpg"><img src="assets/diagrams/photo-backup-flow.jpg" width="100%" alt="Songuo family photo scenario: wireless phone backup to a home NAS and computer, plus picture transfer between phone and iPad"></a>
</p>

## Build a family photo NAS with Songuo

| Common family photo problem | How Songuo helps |
| --- | --- |
| Phone storage keeps filling up | Back up photos and videos wirelessly to a home NAS, computer, or another destination |
| Worried backups will compress photos or lose capture information | Transfer the original file without compression or re-encoding |
| Connecting a phone to a NAS feels complicated | Add a destination in the mobile app, test the connection, then choose where to back up |
| Everyone’s photos are mixed together | Organize by family member and device, then browse the library with member, device, and date filters |
| A phone or network disconnects during backup | Reconnect and continue unfinished transfers while keeping files already saved |
| Finding an older photo takes too long | Search timelines, filenames, tags, and filters |
| Sharing original photos between phones while away from home | Transfer directly over Bluetooth between two phones with Songuo installed; no desktop client needed |

## How families use Songuo

### 1. Back up phone photos to an NAS or computer

Add an NAS/SMB share, WebDAV, SFTP, or another destination in the mobile app. Test the connection, select photos and videos, and start the backup. A home computer running Songuo can also receive media. Automatic backup can be configured using the options available in the client. Reconnect after an interruption to continue unfinished items.

### 2. Transfer directly between phones, iPad, and computers

Select photos or files on the sending device, choose a nearby recipient, and confirm on the receiving device. Two phones with Songuo installed can discover each other and transfer directly over Bluetooth, even away from home and without a desktop client. Phones and iPad can also transfer pictures directly, and a computer can send content to mobile. Photos are transferred as original files, without compression or re-encoding, preserving image quality and information embedded in the file. The real client screenshot below has device names and models redacted.

<p align="center">
  <a href="assets/screenshots/phone-ipad-transfer.png"><img src="assets/screenshots/phone-ipad-transfer.png" width="100%" alt="Songuo device list, computer connection, and receiving confirmation screen; device names and models are redacted"></a>
</p>

### 3. Organize photos by family member and device

The desktop media library can be filtered by date, device, and family member, then organized with filename search and tags. Files with identical content are identified precisely. Similar, burst, cropped, or re-exported photos remain for you to review.

The image below is a MotoAgent-generated library concept. Its photos and controls are fictional, not a product screenshot.

<p align="center">
  <a href="assets/images/photo-library-concept.png"><img src="assets/images/photo-library-concept.png" width="100%" alt="Concept illustration of a family photo library with a timeline, search and filter controls, and fictional photo thumbnails"></a>
</p>

### 4. Edit photos and use AI image tools on desktop

Desktop tools include crop, light, size, clarity, and markup. AI tools cover restoration and enhancement, background or people removal, upscaling, portraits, family photos, image expansion, and product images. AI results are saved as new files, leaving originals unchanged. Remote processing asks for confirmation before submission. Available tools depend on the current client.

The real desktop editing screenshot below has its source filename redacted. It shows the crop, light, size, clarity, markup, and AI tool controls.

<p align="center">
  <a href="assets/screenshots/desktop-photo-editing.png"><img src="assets/screenshots/desktop-photo-editing.png" width="100%" alt="Songuo desktop photo editor showing basic editing and AI tool controls; the source filename is redacted"></a>
</p>

### 5. Organize archived copies while keeping phone originals

Desktop library actions include copy, move, rename, and recycle-bin management. Organizing archived copies is separate from deleting originals on a phone. Backups do not automatically delete phone originals; deleting an original is a separate action with confirmation.

*Screenshot handling: original images stay local in the Git-ignored `images/` folder. Only selected derivatives are published. Device names, models, and filenames are covered in the screenshots above. Images containing medical reports, personal photos, or unrelated private content are excluded.*

## Mobile backup destinations

| Destination | Typical use | Notes |
| --- | --- | --- |
| Computer running Songuo | Receive photos in the home desktop library | Phone and computer connect over a network; no USB cable is required |
| NAS / SMB | Home NAS, router, or computer shared folder | Enter the server address, share, and access details |
| WebDAV | A WebDAV-enabled drive or server | Use the address and write access provided by the service |
| FTP / FTPS / SFTP | File server or self-hosted storage | FTP is unencrypted; use it only on a trusted network |
| USB storage | A connected drive authorized by the phone | An optional backup destination, not USB phone-to-computer transfer |
| S3-compatible object storage | Standard S3, Alibaba Cloud OSS, Tencent Cloud COS, and more | Connection details depend on the storage provider |

You do not have to store photos on a home computer. Add an NAS/SMB share, WebDAV, FTP, FTPS, SFTP, or S3-compatible object storage from mobile, or choose USB storage the phone can access and authorize. Use a server, drive, or object-storage service you already have, then enter its connection details and test the destination. FTP is unencrypted and should be limited to trusted networks.

## From installation to the first backup

1. **Install the right clients:** Get desktop and mobile versions for your systems from [official downloads](https://songuo.motoagent.net/downloads.html). Desktop receives and organizes; mobile backs up, sends, and receives.
2. **Prepare home storage:** Enable an SMB share on the NAS, or prepare the connection details and access rights for WebDAV, SFTP, S3, or another destination.
3. **Add a destination on mobile:** Choose the storage type, enter its connection details, and test it, or select a discovered home computer.
4. **Allow photo access:** Follow the operating system prompt to allow access to selected photos or albums, then choose what to back up and where to save it.
5. **Back up or transfer:** Start a backup manually or configure automatic backup. For phone-to-phone sharing away from home, open Songuo on both phones, allow Bluetooth access and turn Bluetooth on, then select the nearby recipient and confirm on the receiving phone.
6. **Find media on desktop:** Browse archived photos by family member, device, date, filename, or tag.

Phones and computers discover and transfer over a network; a USB cable is not required. Android and iOS control background activity, so a manual backup can be started in the foreground when needed.

## Frequently asked questions

### Can Songuo back up directly to a home NAS?

Yes. Add an NAS or shared folder over SMB, enter the NAS address, share, and access details, then test the connection. WebDAV, FTP, FTPS, SFTP, USB, and S3-compatible object storage are also available.

### Are photos compressed during backup or transfer?

No. Songuo transfers the original file without compression or re-encoding, preserving image quality and information already embedded in the file.

### Can two phones transfer photos while away from home, without a computer?

Yes. Install Songuo on both phones to discover each other and transfer photos directly over Bluetooth. The recipient confirms before receiving; photos are sent as original files.

### Where can I back up photos if I do not want to use a home computer?

Add NAS/SMB, WebDAV, FTP, FTPS, SFTP, or S3-compatible object storage from mobile. USB storage that the phone can access and authorize is also supported. Connection details come from the storage provider.

### Does backup delete originals from my phone?

No. Phone originals are separate from desktop library organization. Deleting originals requires a separate action and confirmation.

### What if a backup is interrupted?

Reopen the client and reconnect to the same device or destination to continue unfinished items. Android and iOS manage background activity; foreground manual backup remains available.

### Are similar photos merged automatically?

No. Songuo identifies files with identical content for exact duplicate handling. You decide what to do with similar, burst, cropped, or re-exported photos.

### Does phone-to-computer transfer use a USB cable?

No. Phone and computer connect over a network. USB storage is an optional backup destination.

### Will AI processing overwrite the original?

No. AI output is saved as a new file, preserving the original. Remote processing asks for confirmation before submission; available tools depend on the current client.

### Which operating systems are supported?

Desktop supports Windows, macOS, and Linux; mobile supports Android and iOS. iPad uses the corresponding iOS client. Check [official downloads](https://songuo.motoagent.net/downloads.html) for installation details.

## Official website and help

- Website: [songuo.motoagent.net](https://songuo.motoagent.net/)
- Downloads: [Songuo Photo Sync clients](https://songuo.motoagent.net/downloads.html)
- Help: [official user guide](https://songuo.motoagent.net/b51820d6f1d2bfb7dbf7eec8d0974817a/help)
- Email: [info@motoagent.net](mailto:info@motoagent.net)
- QQ group: **1130860872**

When reporting an issue, include the client version, device OS, steps, and error message. Do not post storage passwords, access keys, or private photos publicly.

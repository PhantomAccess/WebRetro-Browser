// Optional: Google Drive file IDs. Leave empty to pick files on your own device.
const ROM_FILE_ID = '';
const BIOS_FILE_ID = ''; // only used together with ROM_FILE_ID
const ROM_CORE = 'gba';  // must match a console code in Index.html

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('WebRetro')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function getConfig() {
  return { hasDriveRom: ROM_FILE_ID !== '', core: ROM_CORE };
}

function readFile_(id) {
  const file = DriveApp.getFileById(id);
  return { name: file.getName(), data: Utilities.base64Encode(file.getBlob().getBytes()) };
}

function getDriveRom() {
  return {
    rom: readFile_(ROM_FILE_ID),
    bios: BIOS_FILE_ID ? readFile_(BIOS_FILE_ID) : null
  };
}

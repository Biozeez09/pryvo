import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const crcTable = new Uint32Array(256);

for (let index = 0; index < 256; index += 1) {
  let value = index;
  for (let bit = 0; bit < 8; bit += 1) {
    value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
  }
  crcTable[index] = value >>> 0;
}

function crc32(buffer) {
  let crc = 0xffffffff;

  for (const byte of buffer) {
    crc = crcTable[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  }

  return (crc ^ 0xffffffff) >>> 0;
}

function dosDateTime(date) {
  const year = Math.max(1980, date.getFullYear());
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const seconds = Math.floor(date.getSeconds() / 2);

  return {
    time: (hours << 11) | (minutes << 5) | seconds,
    date: ((year - 1980) << 9) | (month << 5) | day,
  };
}

function localHeader({ nameLength, method, time, date, crc, compressedSize, size }) {
  const buffer = Buffer.alloc(30);
  buffer.writeUInt32LE(0x04034b50, 0);
  buffer.writeUInt16LE(20, 4);
  buffer.writeUInt16LE(0x0800, 6);
  buffer.writeUInt16LE(method, 8);
  buffer.writeUInt16LE(time, 10);
  buffer.writeUInt16LE(date, 12);
  buffer.writeUInt32LE(crc, 14);
  buffer.writeUInt32LE(compressedSize, 18);
  buffer.writeUInt32LE(size, 22);
  buffer.writeUInt16LE(nameLength, 26);
  buffer.writeUInt16LE(0, 28);
  return buffer;
}

function centralHeader(entry) {
  const buffer = Buffer.alloc(46);
  buffer.writeUInt32LE(0x02014b50, 0);
  buffer.writeUInt16LE(20, 4);
  buffer.writeUInt16LE(20, 6);
  buffer.writeUInt16LE(0x0800, 8);
  buffer.writeUInt16LE(entry.method, 10);
  buffer.writeUInt16LE(entry.time, 12);
  buffer.writeUInt16LE(entry.date, 14);
  buffer.writeUInt32LE(entry.crc, 16);
  buffer.writeUInt32LE(entry.compressedSize, 20);
  buffer.writeUInt32LE(entry.size, 24);
  buffer.writeUInt16LE(entry.nameLength, 28);
  buffer.writeUInt16LE(0, 30);
  buffer.writeUInt16LE(0, 32);
  buffer.writeUInt16LE(0, 34);
  buffer.writeUInt16LE(0, 36);
  buffer.writeUInt32LE((0o100644 << 16) >>> 0, 38);
  buffer.writeUInt32LE(entry.offset, 42);
  return buffer;
}

function endOfCentralDirectory({ entryCount, centralSize, centralOffset }) {
  const buffer = Buffer.alloc(22);
  buffer.writeUInt32LE(0x06054b50, 0);
  buffer.writeUInt16LE(0, 4);
  buffer.writeUInt16LE(0, 6);
  buffer.writeUInt16LE(entryCount, 8);
  buffer.writeUInt16LE(entryCount, 10);
  buffer.writeUInt32LE(centralSize, 12);
  buffer.writeUInt32LE(centralOffset, 16);
  buffer.writeUInt16LE(0, 20);
  return buffer;
}

export function createZip(outputPath, files) {
  const chunks = [];
  const entries = [];
  let offset = 0;

  for (const file of files) {
    const name = file.name.replace(/\\/g, "/");
    const nameBuffer = Buffer.from(name, "utf8");
    const data = file.data ?? fs.readFileSync(file.absolutePath);
    const compressed = zlib.deflateRawSync(data, { level: 9 });
    const useDeflate = compressed.length < data.length;
    const payload = useDeflate ? compressed : data;
    const method = useDeflate ? 8 : 0;
    const crc = crc32(data);
    const { time, date } = dosDateTime(file.modifiedAt ?? new Date());

    const header = localHeader({
      nameLength: nameBuffer.length,
      method,
      time,
      date,
      crc,
      compressedSize: payload.length,
      size: data.length,
    });

    chunks.push(header, nameBuffer, payload);

    entries.push({
      nameLength: nameBuffer.length,
      nameBuffer,
      method,
      time,
      date,
      crc,
      compressedSize: payload.length,
      size: data.length,
      offset,
    });

    offset += header.length + nameBuffer.length + payload.length;
  }

  const centralOffset = offset;

  for (const entry of entries) {
    const header = centralHeader(entry);
    chunks.push(header, entry.nameBuffer);
    offset += header.length + entry.nameBuffer.length;
  }

  const centralSize = offset - centralOffset;
  chunks.push(
    endOfCentralDirectory({
      entryCount: entries.length,
      centralSize,
      centralOffset,
    }),
  );

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, Buffer.concat(chunks));

  return {
    bytes: fs.statSync(outputPath).size,
    files: entries.length,
  };
}

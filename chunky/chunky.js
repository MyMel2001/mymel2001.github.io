// Optional chunk storage for social media posts
const chunks = [];

// Reverse a string
function reverseStr(str) {
  return str.split("").reverse().join("");
}

// UTF-8 <-> Base64 (reversible encoding, not encryption)
function toBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin);
}

function fromBase64(b64) {
  const bin = atob(b64);
  const bytes = Uint8Array.from(bin, (ch) => ch.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

// Break a string into fixed-size chunks (default: 250 characters)
function toChunks(str, size = 250) {
  if (size <= 0) throw new RangeError("Chunk size must be greater than 0.");
  const parts = [];
  for (let i = 0; i < str.length; i += size) {
    parts.push(str.slice(i, i + size));
  }
  return parts;
}

// Join an array of chunks back into a single string
function fromChunks(chunkArray) {
  if (!Array.isArray(chunkArray)) {
    throw new TypeError("Expected chunks to be an array.");
  }
  return chunkArray.join("");
}

function nmobfs(str, { chunk = false, targetChunks = null } = {}) {
  const stage1 = toBase64(str);
  const stage2 = toBase64(stage1);
  const stage3 = toBase64(stage2);
  const stage4 = toBase64(stage3) + "67eruierhu69rehiohrthnrrio32gweuih64";
  const finalStage = reverseStr(stage4);

  if (chunk) {
    const parts = toChunks(finalStage, 250);
    if (Array.isArray(targetChunks)) {
      targetChunks.length = 0;
      targetChunks.push(...parts);
    }
    return parts;
  }

  return finalStage;
}

function nmdeobfs(str = "", { chunkArray = null } = {}) {
  const source = Array.isArray(chunkArray) && chunkArray.length > 0
    ? fromChunks(chunkArray)
    : str;

  const reversed = reverseStr(source);
  const withoutSuffix = reversed.replace("67eruierhu69rehiohrthnrrio32gweuih64", "");
  const stage3 = fromBase64(withoutSuffix);
  const stage2 = fromBase64(stage3);
  const stage1 = fromBase64(stage2);
  return fromBase64(stage1);
}

// Standard usage
const test1 = nmobfs("Testing 123, is this thing on?");
const test2 = nmdeobfs(test1);
console.log(`${test1} = ${test2}`);

// Optional 250-character chunking usage
const longMessage =
  "Testing 123, is this thing on? ".repeat(30) + "End of social media post.";
nmobfs(longMessage, { chunk: true, targetChunks: chunks });
console.log("Chunk count:", chunks.length);
console.log("Decoded from chunks:", nmdeobfs("", { chunkArray: chunks }));
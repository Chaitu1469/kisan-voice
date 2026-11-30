import fs from 'node:fs';
import path from 'node:path';

const srcDir = path.resolve('node_modules/onnxruntime-web/dist');
const dstDir = path.resolve('public/ort');

const neededFiles = [
  'ort-wasm-simd-threaded.mjs',
  'ort-wasm-simd-threaded.wasm',
  'ort-wasm-simd-threaded.jsep.mjs',
  'ort-wasm-simd-threaded.jsep.wasm',
  'ort-wasm-simd-threaded.asyncify.mjs',
  'ort-wasm-simd-threaded.asyncify.wasm',
  'ort-wasm-simd-threaded.jspi.mjs',
  'ort-wasm-simd-threaded.jspi.wasm'
];

if (!fs.existsSync(srcDir)) {
  console.log('[copy-ort-wasm] onnxruntime-web/dist not found, skipping copy.');
  process.exit(0);
}

fs.mkdirSync(dstDir, { recursive: true });
let copied = 0;
for (const file of neededFiles) {
  const src = path.join(srcDir, file);
  const dst = path.join(dstDir, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dst);
    copied++;
  }
}
console.log(`[copy-ort-wasm] Synced ${copied} ONNX Runtime WASM files to public/ort/`);

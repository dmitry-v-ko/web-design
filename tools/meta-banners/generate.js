#!/usr/bin/env node
import { generate } from './generator.js';

try {
  if (process.argv.length !== 3) throw new Error('Использование: node tools/meta-banners/generate.js <config.json>');
  const files = await generate(process.argv[2]);
  console.log(`Создано файлов: ${files.length}\n${files.join('\n')}`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}

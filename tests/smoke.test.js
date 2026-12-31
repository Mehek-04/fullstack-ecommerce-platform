import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const js = await readFile(new URL('../app.js', import.meta.url), 'utf8');
const css = await readFile(new URL('../styles.css', import.meta.url), 'utf8');
test('Commerce Studio page exposes its primary interface', () => { assert.match(html, /id="cart-toggle"/); assert.match(html, /id="products"/); assert.match(html, /id="checkout"/); });
test('Commerce Studio JavaScript includes core interactions', () => { assert.match(js, /renderProducts/); assert.match(js, /renderBag/); assert.match(js, /add/); });
test('Commerce Studio includes a mobile responsive layout', () => { assert.match(css, /@media/); });

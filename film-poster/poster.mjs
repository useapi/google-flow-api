import { writeFile } from 'node:fs/promises';
import { setTimeout as wait } from 'node:timers/promises';

const API = 'https://api.useapi.net/v1/google-flow/';
const headers = { Authorization: `Bearer ${process.env.USEAPI_TOKEN}`, 'Content-Type': 'application/json' };
const asset = id => `assets/${encodeURIComponent(id)}`;

const send = async (path, body) => {
  const response = await fetch(API + path, { method: body ? 'POST' : 'GET', headers, body: JSON.stringify(body) });
  if (!response.ok) throw new Error(`${path} answered ${response.status}: ${await response.text()}`);
  return response;
};

// A 202 means Google is still working, so follow the job until it ends
const call = async (path, body) => {
  const response = await send(path, body);
  let answer = await response.json();
  if (response.status !== 202) return answer;
  console.log('Still running:', answer.jobid);
  while (['created', 'started'].includes(answer.status)) {
    await wait(5000);
    answer = await (await send(`jobs/${encodeURIComponent(answer.jobid)}`)).json();
  }
  if (answer.status !== 'completed') throw new Error(JSON.stringify(answer));
  return answer.response;
};

const save = async (file, id, url) => {
  const response = await fetch(url || (await call(asset(id))).url);
  if (!response.ok) throw new Error(`${file}: download answered ${response.status}`);
  await writeFile(file, Buffer.from(await response.arrayBuffer()));
  console.log(file, id);
};

const makeImage = async (file, body) => {
  const settings = { model: 'nano-banana-3', aspectRatio: '16:9', resolution: '2k', count: 1 };
  const image = (await call('images', { ...settings, ...body })).media[0].image.generatedImage;
  await save(file, image.mediaGenerationId, image.fifeUrl);
  return image.mediaGenerationId;
};

// 1. Make the photo
const photo = await makeImage('photo.jpg', {
  prompt: 'A real wildlife-style action photograph taken from water level with a 35mm lens, 1/2500 second shutter, bright late afternoon sun with a deep blue sky and tall white clouds over a Florida swamp. In the foreground on the left a huge real American alligator launches itself out of the water seen from the side, jaws wide open, teeth and pale mouth visible, water pouring off its scales. In the centre a big silver and green fish as long as a forearm twists in mid-air just out of reach of the jaws, hooked on a tight fishing line, scales flashing in the sun. On the right a beautiful woman of about thirty sits on the end of a weathered wooden pier, legs kicked up in the air away from the water, leaning back and pulling on a strongly bent rod with both hands. She has long dark curly hair bouncing in the air, warm brown skin with real texture, and wears a bright yellow cotton sundress. She stares at the alligator with huge eyes and an open mouth, half terrified and half furious, as if shouting that this is her fish. A flip-flop flies off her foot, a thermos and a red tackle box tumble off the pier. A crown of frozen water drops hangs all around. Cypress trees far behind, softly out of focus. The woman, the fish, the alligator, the flip-flop and the tackle box are clearly separate from each other. Believable anatomy, weight and scale, crisp natural sunlight, candid comic timing, not glossy. An original face that resembles no celebrity. No blood, no text, no logos.'
});

// 2. Split it into layers, from back to front
const { layers } = await call('tools/image-extract', {
  mediaGenerationId: photo,
  prompt: 'Exactly three layers: the lake with everything else behind, the woman with her fishing rod, and the alligator together with the fish.'
});
for (const [i, layer] of layers.entries())
  await save(`layer-${i + 1}.${layer.mimeType === 'image/png' ? 'png' : 'jpg'}`, layer.mediaGenerationId, layer.url);

// 3. Turn the dress red. The woman is on the second layer
await makeImage('red-dress.png', {
  reference_1: layers[1].mediaGenerationId,
  prompt: 'Make the yellow dress bright cherry red. Change only the dress. The woman, the fishing rod and every other object stay exactly the same, at the same place and size. Keep everything isolated on a completely transparent background.'
});

// 4. Make the poster and get the file with its pictures built in
const poster = await call('tools/svg-editor', {
  mediaGenerationId: photo,
  prompt: `Turn this photo into a funny summer comedy film poster. Keep the whole photo exactly as it is, as separate layers: the background, the alligator, the fish, the woman with her fishing rod. Add live, editable text in the empty blue sky at the upper left: the title "THAT'S MY FISH!" in two or three lines, very large, in a chunky, playful, hand-painted style display font, warm yellow with a dark outline, slightly tilted. Under the title a small line "ONE LAKE. ONE LUNCH. TWO APPETITES." in white. At the bottom left a small line "IN CINEMAS THIS SUMMER" in white. The text must not cover the woman, the fish or the jaws of the alligator. No other text.`
});
const svg = await (await send(`${asset(poster.mediaGenerationId)}?raw=true`)).text();
await writeFile('poster-en.svg', svg);
console.log('poster-en.svg', poster.mediaGenerationId);

// 5. Change the words, without a new request
const english = ["THAT'S MY", 'FISH!', 'ONE LAKE. ONE LUNCH. TWO APPETITES.', 'IN CINEMAS THIS SUMMER'];
const translations = {
  es: ['¡ESE PEZ', 'ES MÍO!', 'UN LAGO. UN ALMUERZO. DOS HAMBRIENTOS.', 'ESTE VERANO EN CINES'],
  ja: ['それは私の', '魚よ！', '湖は一つ。昼ごはんも一つ。腹ぺこは二人。', 'この夏、劇場公開']
};
const words = text => text.trim().replace(/&(apos|#39);/g, "'");
const found = [...svg.matchAll(/<(?:text|tspan)[^>]*>([^<]*[^<\s])\s*</g)].map(match => words(match[1]));
if (english.some(line => !found.includes(line))) console.log('The poster has other lines:', found);

for (const [language, lines] of Object.entries(translations)) {
  let copy = svg.replace(/>([^<>]+)</g, (all, text) => {
    const i = english.indexOf(words(text));
    return i < 0 ? all : `>${lines[i]}<`;
  });
  // The title font has no Japanese letters, so put one that does in front of it
  if (language === 'ja') copy = copy
    .replace(/<svg[^>]*>/, "$&<style>@import url('https://fonts.googleapis.com/css2?family=Mochiy+Pop+One');</style>")
    .replace(/font-family(="|:\s*)/g, "$&'Mochiy Pop One', ");
  await writeFile(`poster-${language}.svg`, copy);
  console.log(`poster-${language}.svg`);
}

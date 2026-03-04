const fs = require('fs');
const file = 'src/lib/components/ChatBot.svelte';
let content = fs.readFileSync(file, 'utf8');
content = content.replace(/font-size:\s*([\d.]+)px;/g, (m, p1) => {
  return `font-size: ${parseFloat(p1)/16}rem;`;
});
fs.writeFileSync(file, content);

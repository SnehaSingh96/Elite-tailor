const { exec } = require('child_process');
const path = require('path');

// Run the TypeScript file using ts-node
const scriptPath = path.join(__dirname, '../src/scripts/seedDatabase.ts');
const command = `npx ts-node ${scriptPath}`;

exec(command, (error, stdout, stderr) => {
  if (error) {
    console.error(`Error: ${error}`);
    return;
  }
  console.log(stdout);
  if (stderr) {
    console.error(`stderr: ${stderr}`);
  }
}); 
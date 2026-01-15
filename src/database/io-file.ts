import fs from 'node:fs/promises';

export async function readFromFile() {
  try {
    const data = await fs.readFile('src/database/budget.txt', {
      encoding: 'utf8',
    });
    return JSON.parse(data);
  } catch (err) {
    console.error(err);
    return { error: 'file not found' };
  }
}

export async function writeToFile(rowData: any) {
  try {
    await fs.writeFile(
      'src/database/budget.txt',
      `{"currentBudget": ${rowData}}`,
      'utf8',
    );
    console.log('Files created successfully');
  } catch (err) {
    console.error('Error writing files:', err);
  }
}

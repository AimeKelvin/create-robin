#!/usr/bin/env node
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import fs from 'fs-extra';
import kleur from 'kleur';
import { input, select, confirm } from '@inquirer/prompts';
import { spawnSync } from 'node:child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const pkgRoot = path.resolve(__dirname, '..');

function validFolderName(name) {
  return /^[a-zA-Z0-9-_]+$/.test(name);
}
function safeDbName(name) {
  return name.replace(/[^a-zA-Z0-9_]/g, '_');
}
function replaceInFile(file, values) {
  let content = fs.readFileSync(file, 'utf8');
  for (const [key, value] of Object.entries(values)) {
    content = content.split(`__${key}__`).join(String(value));
  }
  fs.writeFileSync(file, content);
}
function walk(dir) {
  const files = [];
  for (const entry of fs.readdirSync(dir)) {
    const full = path.join(dir, entry);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) files.push(...walk(full));
    else files.push(full);
  }
  return files;
}

console.log(kleur.cyan().bold('\ncreate-robin'));
console.log('Full-stack React + Express + MySQL starter for students.\n');

const argName = process.argv[2];
let projectName = argName || await input({ message: 'Project folder name:', default: 'robin-app' });
projectName = projectName.trim();

if (!projectName || !validFolderName(projectName)) {
  console.log(kleur.red('Project name can only contain letters, numbers, dashes, and underscores.'));
  process.exit(1);
}

const dbStyle = await select({
  message: 'Choose backend database style:',
  choices: [
    { name: 'Sequelize ORM', value: 'sequelize' },
    { name: 'Raw SQL with mysql2', value: 'rawsql' },
  ],
});

const moduleStyle = await select({
  message: 'Choose JavaScript module style:',
  choices: [
    { name: 'ES Modules import/export', value: 'esm' },
    { name: 'CommonJS require/module.exports', value: 'cjs' },
  ],
});

const databaseName = safeDbName(await input({ message: 'MySQL database name:', default: projectName.replace(/-/g, '_') + '_db' }));
const backendPort = await input({ message: 'Backend port:', default: '5000' });
const frontendPort = await input({ message: 'Frontend port:', default: '5173' });
const installDeps = await confirm({ message: 'Install frontend and backend dependencies now?', default: false });

const variant = `${dbStyle}-${moduleStyle}`;
const templateDir = path.join(pkgRoot, 'templates', variant);
const targetDir = path.resolve(process.cwd(), projectName);

if (!fs.existsSync(templateDir)) {
  console.log(kleur.red(`Missing template: ${variant}`));
  process.exit(1);
}
if (fs.existsSync(targetDir) && fs.readdirSync(targetDir).length > 0) {
  console.log(kleur.red(`Folder already exists and is not empty: ${projectName}`));
  process.exit(1);
}

await fs.copy(templateDir, targetDir);

const values = {
  PROJECT_NAME: projectName,
  DATABASE_NAME: databaseName,
  BACKEND_PORT: backendPort,
  FRONTEND_PORT: frontendPort,
  DB_STYLE: dbStyle,
  MODULE_STYLE: moduleStyle,
};

for (const file of walk(targetDir)) {
  if (file.includes('node_modules')) continue;
  replaceInFile(file, values);
}

if (installDeps) {
  console.log(kleur.yellow('\nInstalling backend dependencies...'));
  spawnSync('npm', ['install'], { cwd: path.join(targetDir, 'backend'), stdio: 'inherit', shell: true });
  console.log(kleur.yellow('\nInstalling frontend dependencies...'));
  spawnSync('npm', ['install'], { cwd: path.join(targetDir, 'frontend'), stdio: 'inherit', shell: true });
}

console.log(kleur.green().bold('\nProject created successfully!'));
console.log(`\nNext steps:\n  cd ${projectName}\n\n  # 1. Create MySQL database:\n  mysql -u root -p -e "CREATE DATABASE ${databaseName};"\n\n  # 2. Start backend:\n  cd backend\n  npm install\n  npm run dev\n\n  # 3. Start frontend in another terminal:\n  cd ../frontend\n  npm install\n  npm run dev\n`);
console.log(kleur.cyan('Read the generated README.md for login and CRUD instructions.\n'));

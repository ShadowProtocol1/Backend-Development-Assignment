
const { spawn } = require('child_process');
const path = require('path');
(async () => {
  let chalk;
  try {
    chalk = (await import('chalk')).default;
  } catch (e) {
    console.log('Installing chalk for colored output...');
    require('child_process').execSync('npm install chalk', { stdio: 'inherit' });
    chalk = (await import('chalk')).default;
  }

  const services = [
    { name: 'Service1', color: chalk.cyan, cwd: path.join(__dirname, 'backend', 'service1') },
    { name: 'Service2', color: chalk.magenta, cwd: path.join(__dirname, 'backend', 'service2') },
    { name: 'Gateway', color: chalk.green, cwd: path.join(__dirname, 'gateway') },
  ];

  const fs = require('fs');
  for (const { cwd, name } of services) {
    if (!fs.existsSync(path.join(cwd, 'node_modules'))) {
      console.log(chalk.yellow(`[${name}] Installing dependencies...`));
      require('child_process').execSync('npm install', { cwd, stdio: 'inherit' });
    } else {
      console.log(chalk.blue(`[${name}] node_modules found, skipping npm install.`));
    }
  }

  function prefixStream(stream, label, color) {
    let buffer = '';
    stream.on('data', chunk => {
      buffer += chunk.toString();
      let lines = buffer.split(/\r?\n/);
      buffer = lines.pop();
      for (const line of lines) {
        if (line.trim() !== '') {
          console.log(color(`[${label}]`), line);
        }
      }
    });
    stream.on('end', () => {
      if (buffer.trim() !== '') {
        console.log(color(`[${label}]`), buffer);
      }
    });
  }

  const procs = services.map(({ name, color, cwd }) => {
    const proc = spawn('node', ['index.js'], { cwd, shell: true });
    prefixStream(proc.stdout, name, color);
    prefixStream(proc.stderr, name, color);
    proc.on('close', code => {
      console.log(color(`[${name}] exited with code ${code}`));
    });
    return proc;
  });

  process.on('SIGINT', () => {
    procs.forEach(proc => proc.kill());
    process.exit();
  });
})();

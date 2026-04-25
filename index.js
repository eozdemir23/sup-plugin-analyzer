import os from 'os';
import { execSync } from 'child_process';

export default async function(sup, args) {
    const { chalk, fs, path, config } = sup;
    let currentConfig = { ...config };

    console.clear();
    process.stdout.write('\x1B[?25l'); 

    const getWinData = (cmd) => {
        try {
            return execSync(cmd, { encoding: 'utf8' }).trim().split('\n')[1]?.trim() || "N/A";
        } catch (e) { return "N/A"; }
    };

    const render = () => {
        process.stdout.write('\x1b[0;0H');

        // --- GELİŞMİŞ VERİ TOPLAMA (CMD/WMIC) ---
        const gpu = getWinData('wmic path win32_VideoController get name');
        const motherboard = getWinData('wmic baseboard get product');
        const bios = getWinData('wmic bios get smbiosbiosversion');
        const serial = getWinData('wmic bios get serialnumber');
        const lastBoot = getWinData('wmic os get lastbootuptime').substring(0, 12);
        
        // Bellek & Disk
        const totalMem = (os.totalmem() / 1024 / 1024 / 1024).toFixed(1);
        const freeMem = (os.freemem() / 1024 / 1024 / 1024).toFixed(1);
        const usedMem = (totalMem - freeMem).toFixed(1);
        const memPercent = Math.round((usedMem / totalMem) * 100);

        let diskSpace = "N/A";
        try {
            const diskRaw = execSync('wmic logicaldisk where "DeviceID=\'C:\'" get size,freespace').toString().split(/\s+/);
            diskSpace = `${(parseInt(diskRaw[2]) / 1024 / 1024 / 1024).toFixed(0)}GB / ${(parseInt(diskRaw[3]) / 1024 / 1024 / 1024).toFixed(0)}GB`;
        } catch (e) {}

        // --- TASARIM KATMANI ---
        console.log(`\n  ${chalk.bgWhite.black.bold("   COMMAND CENTER ")}  ${chalk.gray("v1.5.0")}`);
        console.log(`  ${chalk.dim("─".repeat(65))}`);

        // 1. BLOK: CORE HARDWARE
        console.log(`  ${chalk.bold("Processor & Graphics")}`);
        console.log(`  ${chalk.gray("  CPU:")}        ${chalk.white(os.cpus()[0].model.replace(/\(R\)|\(TM\)|Core/g, '').trim())}`);
        console.log(`  ${chalk.gray("  GPU:")}        ${chalk.cyan(gpu)}`);
        console.log(`  ${chalk.gray("  Board:")}      ${chalk.white(motherboard)} ${chalk.dim("(BIOS: " + bios + ")")}\n`);

        // 2. BLOK: PERFORMANCE
        console.log(`  ${chalk.bold("Performance")}`);
        const barWidth = 40;
        const filled = Math.round((memPercent / 100) * barWidth);
        const memBar = chalk.magenta("┃".repeat(filled)) + chalk.gray("┃".repeat(barWidth - filled));
        
        console.log(`  ${chalk.gray("  RAM Usage:")}   ${memBar} ${chalk.white(memPercent + "%")}`);
        console.log(`  ${chalk.gray("  Details:")}     ${chalk.white(usedMem + "GB used of " + totalMem + "GB")}`);
        console.log(`  ${chalk.gray("  Disk (C:):")}   ${chalk.white(diskSpace)}`);
        console.log(`  ${chalk.gray("  Load Avg:")}    ${chalk.white(os.loadavg().map(l => l.toFixed(2)).join(" / "))}\n`);

        // 3. BLOK: SYSTEM & PROJECT
        console.log(`  ${chalk.bold("System & Environment")}`);
        console.log(`  ${chalk.gray("  OS Version:")}  ${chalk.white(os.type() + " " + os.release())}`);
        console.log(`  ${chalk.gray("  Uptime:")}      ${chalk.white((os.uptime() / 3600).toFixed(1) + " hours")}`);
        console.log(`  ${chalk.gray("  Project:")}     ${chalk.yellow(path.basename(process.cwd()))} ${chalk.dim("[" + Object.keys(currentConfig).length + " deps]")}`);
        
        const lock = fs.existsSync(path.join(process.cwd(), 'sup-lock.json')) ? chalk.green("✓ Locked") : chalk.red("✗ Unlocked");
        console.log(`  ${chalk.gray("  Integrity:")}   ${lock}\n`);

        // 4. BLOK: NETWORK & SECURITY
        console.log(`  ${chalk.bold("Connectivity")}`);
        const net = os.networkInterfaces();
        const ip = net['Wi-Fi']?.[1]?.address || net['Ethernet']?.[1]?.address || "Offline";
        console.log(`  ${chalk.gray("  Local IP:")}    ${chalk.white(ip)}`);
        console.log(`  ${chalk.gray("  Hostname:")}    ${chalk.white(os.hostname())}`);
        console.log(`  ${chalk.gray("  Serial No:")}   ${chalk.dim(serial)}\n`);

        console.log(`  ${chalk.dim("  Last Boot: " + lastBoot + " | Press CTRL+C to Exit")}`);
    };

    const interval = setInterval(render, 1000);
    process.on('SIGINT', () => {
        clearInterval(interval);
        process.stdout.write('\x1B[?25h');
        console.log(chalk.magenta("\n    Session ended. Performance logged."));
        process.exit();
    });
    render();
}

export const verify = () => "!1qaz2WSX3edc4RFV%56";

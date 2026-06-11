// Target UI Component Reference Links
const cpuBar = document.getElementById('cpu-bar-fill');
const ramBar = document.getElementById('ram-bar-fill');
const gpuBar = document.getElementById('gpu-bar-fill');

const cpuText = document.getElementById('cpu-text-pct');
const ramText = document.getElementById('ram-text-pct');
const gpuText = document.getElementById('gpu-text-pct');

const tableBody = document.getElementById('process-table-body');
const spawnTaskBtn = document.getElementById('spawn-task-btn');
const downloadDiagBtn = document.getElementById('download-diag-btn');

// App Global State Array Databases
let activeProcessesRegistry = [
    { pid: 1024, name: "system_kernel.exe", status: "RUNNING", memory: "142 MB" },
    { pid: 4092, name: "vscode_workspace.dll", status: "RUNNING", memory: "412 MB" },
    { pid: 7110, name: "discord_client.exe", status: "RUNNING", memory: "185 MB" },
    { pid: 8845, name: "roblox_player.bin", status: "RUNNING", memory: "890 MB" },
    { pid: 9214, name: "spotify_audio.exe", status: "RUNNING", memory: "94 MB" }
];

const mockProcessNames = ["chrome_tab.exe", "compiler_gcc.exe", "nvidia_overlay.dll", "steam_api.dll", "explorer_core.bin"];

// --- PIPELINE 1: HARDWARE METRICS CLOCK SYNC LOOP ---
function runHardwareTelemetryCycle() {
    // Generate organic looking floating value loads
    const cpuLoad = Math.floor(Math.random() * (88 - 12) + 12);
    const ramLoad = Math.floor(Math.random() * (94 - 40) + 40);
    const gpuLoad = Math.floor(Math.random() * (75 - 5) + 5);

    // Render scales smoothly into the CSS canvas layouts
    cpuBar.style.width = `${cpuLoad}%`;
    ramBar.style.width = `${ramLoad}%`;
    gpuBar.style.width = `${gpuLoad}%`;

    cpuText.innerText = `${cpuLoad}%`;
    ramText.innerText = `${ramLoad}%`;
    gpuText.innerText = `${gpuLoad}%`;
}

// --- PIPELINE 2: ACTIVE KERNEL TASK CONSOLE RENDERER ---
function renderProcessTableGrid() {
    tableBody.innerHTML = ''; // Wipe interface listing nodes cleanly

    activeProcessesRegistry.forEach(process => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>#${process.pid}</td>
            <td style="color:#ffffff; font-weight:600;">${process.name}</td>
            <td><span class="status-txt">●</span> ${process.status}</td>
            <td>${process.memory}</td>
            <td><button class="kill-btn" onclick="terminateTaskNode(${process.pid})">KILL THREAD</button></td>
        `;
        tableBody.appendChild(row);
    });
}

// Thread Interrupt Action: Removes items from internal arrays using target ID matches
window.terminateTaskNode = function(pidTarget) {
    activeProcessesRegistry = activeProcessesRegistry.filter(item => item.pid !== pidTarget);
    renderProcessTableGrid();
};

// Spawn Process Task Generator Utility
spawnTaskBtn.addEventListener('click', () => {
    const randomName = mockProcessNames[Math.floor(Math.random() * mockProcessNames.length)];
    const randomPid = Math.floor(Math.random() * (9999 - 1000) + 1000);
    const randomMemory = `${Math.floor(Math.random() * (600 - 30) + 30)} MB`;

    activeProcessesRegistry.push({
        pid: randomPid,
        name: randomName,
        status: "RUNNING",
        memory: randomMemory
    });

    renderProcessTableGrid();
});

// --- PIPELINE 3: TECHNICAL SYSTEM MANIFEST DIAGNOSTIC WRITER ---
function compileSystemDiagnosticReport() {
    let report = `==================================================\n`;
    report += `     AEROTASK // CENTRAL DIAGNOSTIC SNAPSHOT       \n`;
    report += `     COMPILED: ${new Date().toLocaleString()}     \n`;
    report += `==================================================\n\n`;
    
    report += `[+] CURRENT COMPONENT FREQUENCY STABILITY OVERVIEWS:\n`;
    report += `   - CPU ALLOCATION INDICES: ${cpuText.innerText}\n`;
    report += `   - MEMORY INSTANCE ALLOCATION: ${ramText.innerText}\n`;
    report += `   - GRAPHICS PIPELINE THREAD LOAD: ${gpuText.innerText}\n\n`;
    
    report += `[+] ACTIVE HARDWARE PROCESS SEGMENT REGISTRIES (${activeProcessesRegistry.length} THREADS ACTIVE):\n`;
    
    activeProcessesRegistry.forEach((task, idx) => {
        report += `   ${idx + 1}. [PID: ${task.pid}] -> NAME: ${task.name} | STATE: ${task.status} | MEM: ${task.memory}\n`;
    });
    
    report += `\n==================================================\n`;
    report += `END OF LOG STREAM // MONITOR NODE FILE EXPORT\n`;

    // Package configurations into an offline text asset download blob
    const diagnosticBlob = new Blob([report], { type: 'text/plain' });
    const virtualLink = document.createElement('a');
    virtualLink.href = URL.createObjectURL(diagnosticBlob);
    virtualLink.download = `AeroTask-Diagnostic-Dump-${Date.now()}.txt`;
    
    document.body.appendChild(virtualLink);
    virtualLink.click();
    document.body.removeChild(virtualLink);
}

downloadDiagBtn.addEventListener('click', compileSystemDiagnosticReport);

// --- INITIALIZATION MOUNT PIPELINES ---
window.addEventListener('DOMContentLoaded', () => {
    renderProcessTableGrid();
    runHardwareTelemetryCycle();
    
    // Set continuous metric refresh clocks to sync telemetry streams smoothly
    setInterval(runHardwareTelemetryCycle, 1200);
});
# packgitignore.ps1
# Crea un ZIP limpio del proyecto sin node_modules, .next, dist, build, coverage, out,
# .git, .vscode, .idea ni archivos .env*

# === 1. Nombre del ZIP que vamos a generar ===
$zipName = "proyecto-limpio.zip"

# Si ya existe un zip viejo con el mismo nombre, lo borramos para no duplicar
if (Test-Path $zipName) {
    Remove-Item $zipName -Force
}

# === 2. Construir la lista de archivos que SÍ vamos a incluir ===
# Get-ChildItem: busca todos los archivos reales (-File) recursivamente (-Recurse)
# Where-Object: excluye rutas que contengan carpetas que no queremos comprimir

$items = Get-ChildItem -Recurse -File -Force | Where-Object {
    $_.FullName -notmatch '\\node_modules\\' `
    -and $_.FullName -notmatch '\\\.next\\' `
    -and $_.FullName -notmatch '\\dist\\' `
    -and $_.FullName -notmatch '\\build\\' `
    -and $_.FullName -notmatch '\\coverage\\' `
    -and $_.FullName -notmatch '\\out\\' `
    -and $_.FullName -notmatch '\\\.git\\' `
    -and $_.FullName -notmatch '\\\.vscode\\' `
    -and $_.FullName -notmatch '\\\.idea\\' `
    # Esta línea excluye TODOS los .env: .env, .env.local, .env.production, etc.
    -and ($_.Name -notmatch '^\.env(\.|$)')
} | Select-Object -Unique

# === 3. Comprimir esa lista de archivos en un zip ===
Compress-Archive -Path $items -DestinationPath $zipName -Force

Write-Host "✅ Listo. Se creó $zipName sin node_modules, .next ni secretos .env"

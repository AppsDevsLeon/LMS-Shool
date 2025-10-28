param(
  [string]$Name = "project-$(Get-Date -Format yyyyMMdd)"
)

# 1) Prepara rutas
$Root = (Get-Location).Path
$Tmp  = Join-Path $env:TEMP ("pack-" + [Guid]::NewGuid())
$Zip  = Join-Path $Root ("$Name.zip")

# 2) Limpia zip existente si lo hubiera
if (Test-Path $Zip) { Remove-Item $Zip -Force }

# 3) Crea staging temporal (excluye carpetas pesadas con ROBOCOPY)
New-Item -ItemType Directory -Path $Tmp | Out-Null

# /MIR  = reflejar estructura
# /XD   = excluir directorios
# /XF   = excluir archivos
# /R:0  = no reintentos
# /W:0  = sin espera
# /NFL /NDL /NJH /NJS /NP = salida concisa
robocopy "$Root" "$Tmp" /MIR `
  /XD node_modules .next .git dist coverage .turbo out .vercel `
  /XF *.log *.tmp *.temp `
  /R:0 /W:0 /NFL /NDL /NJH /NJS /NP | Out-Null

# 4) Comprime la carpeta temporal (preserva estructura, sin duplicados)
Compress-Archive -Path (Join-Path $Tmp '*') -DestinationPath $Zip -Force

# 5) Limpia staging
Remove-Item $Tmp -Recurse -Force

Write-Host "✅ Creado: $Zip"

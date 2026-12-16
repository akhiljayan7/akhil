$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
$failures = 0
$passed = 0

function Assert-Check {
  param(
    [string]$Name,
    [bool]$Condition,
    [string]$Detail = ""
  )
  if ($Condition) {
    Write-Host "[PASS] $Name" -ForegroundColor Green
    $script:passed++
  } else {
    Write-Host "[FAIL] $Name - $Detail" -ForegroundColor Red
    $script:failures++
  }
}

Write-Host "Running Stage 1 Architecture & Security Verification..." -ForegroundColor Cyan

# 1. Required files check
$requiredFiles = @(
  "package.json",
  "tsconfig.json",
  "next.config.ts",
  "postcss.config.mjs",
  ".env.example",
  ".gitignore",
  "public/images/akhil-portrait.jpg",
  "docs/ARCHITECTURE.md",
  "docs/DATABASE_SCHEMA.md",
  "docs/SECURITY_MODEL.md",
  "docs/VERIFIED_PROFILE_INVENTORY.md",
  "supabase/migrations/0001_core_auth_and_roles.sql",
  "supabase/migrations/0002_careers_and_vacancies.sql",
  "supabase/migrations/0003_builders_and_monetisation.sql",
  "supabase/migrations/0004_rls_and_storage.sql",
  "supabase/migrations/0005_seed_categories_and_pages.sql",
  "src/data/verified-profile.ts",
  "src/lib/env.ts",
  "src/lib/env.server.ts",
  "src/lib/routes.ts",
  "src/lib/security/rbac.ts",
  "src/types/database.ts",
  "src/types/portfolio.ts",
  "src/types/careers.ts",
  "src/types/builder.ts",
  "src/types/admin.ts"
)

foreach ($rel in $requiredFiles) {
  $full = Join-Path $root $rel
  Assert-Check "Exists: $rel" (Test-Path $full) "File missing"
}

# 2. JSON validity checks
foreach ($jsonRel in @("package.json", "tsconfig.json")) {
  $jsonPath = Join-Path $root $jsonRel
  $validJson = $true
  try {
    Get-Content $jsonPath -Raw | ConvertFrom-Json | Out-Null
  } catch {
    $validJson = $false
  }
  Assert-Check "Valid JSON: $jsonRel" $validJson "Invalid JSON syntax"
}

# 3. Single-domain & route checks
$routesContent = Get-Content (Join-Path $root "src/lib/routes.ts") -Raw
$requiredRouteLiterals = @(
  "/portfolio",
  "/careers",
  "/careers/jobs",
  "/careers/cv-builder",
  "/careers/letter-builder",
  "/careers/resources",
  "/careers/employers",
  "/admin/login",
  "/admin/dashboard"
)
foreach ($r in $requiredRouteLiterals) {
  Assert-Check "Route constant present: $r" ($routesContent.Contains("`"$r`"")) "Missing route"
}

# 4. SQL RLS & security invariants
$m1 = Get-Content (Join-Path $root "supabase/migrations/0001_core_auth_and_roles.sql") -Raw
$m2 = Get-Content (Join-Path $root "supabase/migrations/0002_careers_and_vacancies.sql") -Raw
$m3 = Get-Content (Join-Path $root "supabase/migrations/0003_builders_and_monetisation.sql") -Raw
$m4 = Get-Content (Join-Path $root "supabase/migrations/0004_rls_and_storage.sql") -Raw
$m5 = Get-Content (Join-Path $root "supabase/migrations/0005_seed_categories_and_pages.sql") -Raw

$allTables = @()
foreach ($sql in @($m1, $m2, $m3)) {
  $matches = [regex]::Matches($sql, 'CREATE TABLE IF NOT EXISTS public\.([a-z_]+)')
  foreach ($m in $matches) {
    $allTables += $m.Groups[1].Value
  }
}

Assert-Check "Discovered 17 public tables" ($allTables.Count -eq 17) "Found $($allTables.Count)"
foreach ($tbl in $allTables) {
  Assert-Check "RLS enabled on public.$tbl" ($m4.Contains("ALTER TABLE public.$tbl ENABLE ROW LEVEL SECURITY;")) "Missing ENABLE ROW LEVEL SECURITY"
}

Assert-Check "Anti-self-escalation trigger present" ($m1.Contains("trg_prevent_role_self_escalation")) "Missing trigger"
Assert-Check "Role helpers isolated in unexposed private schema" ($m1.Contains("CREATE SCHEMA IF NOT EXISTS private;") -and $m4.Contains("private.is_admin_or_above()")) "Helpers should live in private schema"
Assert-Check "RLS policies cache auth.uid() via (select auth.uid())" ($m4.Contains("(select auth.uid())") -and -not ($m4 -match '(?<!select\s)auth\.uid\(\)')) "Use (select auth.uid()) in RLS policies"
Assert-Check "Signup defaults role to candidate" ($m1.Contains("'candidate',") -and $m1.Contains("on_auth_user_created")) "Missing safe signup trigger"
Assert-Check "No reserved PL/pgSQL current_role variable" (-not ($m1 -match '\bcurrent_role\s+public\.app_role\b')) "Found reserved keyword current_role"
Assert-Check "Zero fake vacancies seeded in 0005" (-not ($m5 -match 'INSERT INTO public\.vacancies')) "Seed should not invent vacancies"

# 5. Secret hygiene checks
$envExample = Get-Content (Join-Path $root ".env.example") -Raw
Assert-Check "Service role key not NEXT_PUBLIC_" (-not ($envExample -match 'NEXT_PUBLIC_.*SERVICE_ROLE')) "Service role key must never use NEXT_PUBLIC_"
$gitignore = Get-Content (Join-Path $root ".gitignore") -Raw
Assert-Check ".gitignore excludes .env*.local" ($gitignore.Contains(".env*.local")) "Missing .env*.local ignore"

$envClient = Get-Content (Join-Path $root "src/lib/env.ts") -Raw
Assert-Check "Client env loader does not read SUPABASE_SERVICE_ROLE_KEY" (-not $envClient.Contains("SUPABASE_SERVICE_ROLE_KEY")) "Service role leaked to client env"

Write-Host ""
Write-Host "Stage 1 Verification Summary: $passed passed, $failures failed." -ForegroundColor $(if ($failures -eq 0) { "Green" } else { "Red" })
if ($failures -gt 0) {
  exit 1
}

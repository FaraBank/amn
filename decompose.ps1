$fabTag = & (Join-Path (Join-Path (Split-Path -Parent $PSScriptRoot) "scripts") "tag.ps1") -Repo $PSScriptRoot
$envFile = Join-Path (Split-Path -Parent $PSScriptRoot) "+env"
$savedFabTag = $env:FAB_TAG
$env:FAB_TAG = $fabTag

$env:FAB_TAG

try {
	Push-Location $PSScriptRoot
	try {
		docker compose --env-file $envFile -f compose.yml down -v
	}
	finally {
		Pop-Location
	}
}
finally {
	$env:FAB_TAG = $savedFabTag
}

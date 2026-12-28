$fabTag = & (Join-Path (Join-Path (Split-Path -Parent $PSScriptRoot) "scripts") "tag.ps1") -Repo $PSScriptRoot
$savedFabTag = $env:FAB_TAG
$env:FAB_TAG = $fabTag

$env:FAB_TAG

try {
	Push-Location $PSScriptRoot
	try {
		docker compose -f compose.yml down -v
		docker volume rm fab__amn__pg__vl
		docker volume rm fab__amn__sw__vl
		docker volume rm fab__amn__ltse__keys__vl
		docker volume rm fab__amn__ltse__libs__vl
	}
	finally {
		Pop-Location
	}
}
finally {
	$env:FAB_TAG = $savedFabTag
}

$envNames = @( & (Join-Path (Join-Path (Split-Path -Parent $PSScriptRoot) "scripts") "env.ps1") -Repo $PSScriptRoot )
$fabTag = & (Join-Path (Join-Path (Split-Path -Parent $PSScriptRoot) "scripts") "tag.ps1") -Repo $PSScriptRoot

echo $fabTag

$buildArgs = @()
foreach ($name in $envNames) {
	if ([string]::IsNullOrWhiteSpace($name)) {
		continue
	}

	$buildArgs += "--build-arg"
	$buildArgs += $name
}

docker build --load @buildArgs -t "ghcr.io/farabank/amn-local:$fabTag" -f ./Dockerfile ./

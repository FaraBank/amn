docker rm -f fb__admin__os_engine
docker rm -f fb__admin__os_dashboards
docker rm -f fb__admin__pgdb
docker rm -f fb__admin__pgmg
docker rm -f fb__admin__fwy
docker rm -f fb__admin__kc
docker rm -f fb__admin__hc
docker rm -f fb__admin__sw_master
docker rm -f fb__admin__sw_volume
docker rm -f fb__admin__sw_filer
docker rm -f fb__admin__sw_s3
docker rm -f fb__admin__api

docker ps -a --filter volume=fb__admin__pg_vl -q | ForEach-Object { docker rm -f $_ }
docker volume rm fb__admin__pg_vl

docker ps -a --filter volume=fb__admin__os_vl -q | ForEach-Object { docker rm -f $_ }
docker volume rm fb__admin__os_vl

docker ps -a --filter volume=fb__admin__hc_vl -q | ForEach-Object { docker rm -f $_ }
docker volume rm fb__admin__hc_vl

docker ps -a --filter volume=fb__admin__sw_vl -q | ForEach-Object { docker rm -f $_ }
docker volume rm fb__admin__sw_vl

$net="fb__admin__net"
docker network inspect $net --format '{{range $id, $c := .Containers}}{{println $id}}{{end}}' |
ForEach-Object { docker rm -f $_ }
docker network rm $net

docker ps -a --format "{{.Names}}"
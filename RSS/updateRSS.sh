while true; do
	wget -O rs.xml https://www.dr.dk/nyheder/service/feeds/senestenyt
	sleep 1h
	echo "downloaded the new feed"
done

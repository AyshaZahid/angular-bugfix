TCWidget.init({
    apikey: '2f7589c35dd51428fc5d33de32dedb22', // Replace with your actual API key
    container: 'tireconnect'
}).then(function (widget) {
    widget.searchByVehicle({
        year: '2017',
        make: 'Toyota',
        model: 'Highlander',
        trim: 'SE',
        car_tire_id: '168544',
        season_id: '0'
    });
});
//3ashan a3mel create lel AJAX object el haye3mel request lel JSON file
var xhr = new XMLHttpRequest();

xhr.onreadystatechange = function () {
    //if finished loading and success => we can read json
    if (xhr.readyState == 4 && xhr.status == 200) {

        var data = JSON.parse(xhr.responseText);

        var bandSelect = document.getElementById("band");

        //loop through band and create an option for each
        for (var band in data) {
            var option = document.createElement("option"); //creates DOM element
            option.text = band;
            //instead of:
            //document.getElementById("band").innerHTML +="<option value='" + band + "'>" + band + "</option>";)
            bandSelect.appendChild(option);//adds the data using DOM manipulation
        }

        //if i choose band:beatles => selectedBand=beatles
        //then law e5tart el band load el artist
        bandSelect.onchange = function () {
            var selectedBand = this.value; //bandSelect.value
            var artistSelect = document.getElementById("artist");
            //if options length greater than 1 => remove the option at index 1
            //so that previously selected option will be removed and the rest will show 
            while (artistSelect.options.length > 1) { 
                artistSelect.remove(1);
            }
            
            var artists = data[selectedBand];

            for (var i = 0; i < artists.length; i++) {
                var option = document.createElement("option");
                option.text = artists[i].name;
                //artist's link
                option.value = artists[i].value;
                artistSelect.appendChild(option);
            }

            // open artist's link
            artistSelect.onchange = function () {
                window.open(this.value); //artistSelect.value

            }

        }

    }

}

xhr.open("GET", "rockbands.json");
xhr.send();



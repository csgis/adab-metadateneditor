import Noty from 'noty';

let removeColsNotinScheme = function(headers, s) {
    let removeCount = 0;
    let table = $(".csv-table");
    let toRemove = [];

    // Get Index of headers which is not in scheme and save it in toRemove
    headers.forEach( (el, index) => {
        if (!s.hasOwnProperty(el)){
            toRemove.push(index);
        }
    });

    // Reverse the array that we start backwards
    toRemove.reverse();
    console.log(toRemove);

    // Iterate over each tr and remove saved in toRemove
    table.find("tr").each(function() {
        var counter = 0;
        $(this).find("td,th").each(function(){
            if (toRemove.includes(counter)){
                $(this).addClass('toDelete');
                removeCount = removeCount + 1;
            }
            counter = counter+1;
        })

    table.find(".toDelete").remove();
    });

    if (removeCount) {
        new Noty({
            text: 'Im Schema nicht vorhandene Spalten wurden entfernt.',
            layout: 'bottomRight',
            type: 'warning',
            timeout: '3000',
        }).show();
    }
}

export {removeColsNotinScheme};

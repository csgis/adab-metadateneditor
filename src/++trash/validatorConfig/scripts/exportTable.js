import downloadCSV from './downloadCsv'

export default function exportTableToCSV(filename, table) {
    let csv = [];
    let rows = $(table+" tr");
    
    for (let i = 0; i < rows.length; i++) {
        let row = [], cols = rows[i].querySelectorAll("div, th");
        
        for (let j = 0; j < cols.length; j++) {
            var theText = cols[j].innerText;
            var isnum = /\d+(\.\d+)?$/.test(theText);
            if (isnum){
                 row.push(theText);
             } else{
                row.push('"'+theText+'"');
             }
        }
        
        csv.push(row.join(";"));        
    }
    // Download CSV file
    downloadCSV(csv.join("\r\n"), filename);
}

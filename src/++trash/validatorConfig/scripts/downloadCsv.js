export default function downloadCSV(csv, filename) {
    let csvFile = new Blob(["\uFEFF"+csv], {type: "text/csv; charset=UTF-8"});
    let downloadLink;

    if (navigator.appVersion.toString().indexOf('.NET') > 0) {
        window.navigator.msSaveOrOpenBlob(csvFile, filename);
      } else {
        // Download link
        downloadLink = document.createElement("a");

        // File name
        downloadLink.download = filename;

        // Create a link to the file
        downloadLink.href = window.URL.createObjectURL(csvFile);

        // Hide download link
        downloadLink.style.display = "none";

        // Add the link to DOM
        document.body.appendChild(downloadLink);

        // Click download link
        downloadLink.click();
  }

}

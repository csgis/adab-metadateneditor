import buildTable from './buildTable';


export default function parseCSV(filename, file) {

  var config = {
    delimiter: ";", // auto-detect
    newline: "", // auto-detect
    quoteChar: '"',
    header: true,
    dynamicTyping: false,
    preview: 0,
    encoding: "UTF-8",
    worker: true,
    comments: false,
    step: undefined,
    complete: function complete(response) {
      // Remove loader
      console.log('loaded');
      let headersArray = response.meta.fields;
      let headersArrayRemoveFirstBlank = headersArray.map(n => n.replace(/^[\s]+/g, ''));

      let headersArrayRemoveNonAscii = headersArrayRemoveFirstBlank.map(n => n.replace(/[^\x00-\x7F]/g, ''));
      let headersArrayCleaned = headersArrayRemoveNonAscii.map(n => n.replace(/[\t]+/g, ''));
      var rows = response.data;
      buildTable(filename, headersArrayCleaned, rows);
      $('img.img__loading').hide();
    },
    error: function error(_error) {
      return alert(_error);
    },
    download: false,
    skipEmptyLines: true,
    chunk: undefined,
    fastMode: undefined,
    withCredentials: undefined
  };


  Papa.parse(file, config);
};

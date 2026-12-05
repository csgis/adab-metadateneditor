import parseCSV from './parseCSV';

$('#fileinput').on('change', function(e) {
      window.selectedVersion = $('input.select__version:checked').val();

      // if (window.selectedVersion == 'v2'){
      //   alert('not implemented')
      //   return;
      // };
      $('.start__help').hide();
      $('img.img__loading').show();
      console.log(this.files[0].name);

      if (!window.File || !window.FileReader || !window.FileList || !window.Blob) {
        alert('Ihr Browser ist zu alt bitte updaten Sie Ihre Software!');
        return;
      }
      if (!this) {
        alert("Inputfeld nicht gefunden");
      } else if (!this.files) {
        alert("Ihr Browser unterstützt die erforderte File Api nicht vollumfänglich. Bitte Updaten Sie Ihre Software");
      } else if (this.files.length < 1) {
        alert("Sie müssen eine Datei auswählen!");
      }

      var m = this.files[0];
      readFile(m, (e) => {

        $('.js-current-file').text(m.name);
        parseCSV(m.name, e.target.result);
      });

      // Disabled by now as Internet Explorer complained.
      //$('#fileinput').reset();

    });

    function readFile(file, callback) {
      let UserEncoding = $('.js_encoding_select option:selected').val();
      var reader = new FileReader();
      reader.onload = callback;
      reader.readAsText(file,UserEncoding);
    }

export const readSingleFile = () => {
       return true;
};

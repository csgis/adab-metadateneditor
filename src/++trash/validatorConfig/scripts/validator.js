import Noty from 'noty';
import register_v2 from './schemeRegister-v2';
import register_v3 from './schemeRegister-v3';
import { removeColsNotinScheme } from './removeColsNotinScheme';

let readSelectedScheme = () => {
  return window.selectedVersion
}

let validator = function() {
  let informUser = (totalErrors) => {
      if (totalErrors > 0) {
          new Noty({
              text: 'Anzahl an fehlerhaften Feldern: ' + totalErrors,
              layout: 'bottomRight',
              timeout: '3000',
              type: 'warning'
          }).show();
      } else {
          $('button.export').addClass('okay green');
          $('button.report').addClass('okay green');
          new Noty({
              text: 'Es wurden keine Fehler festgestellt. Sie können die Tabelle nun herunterladen.',
              layout: 'bottomRight',
              timeout: '3000',
              type: 'info'
          }).show();
      }
  }

  let getHeader = (table) => {
      let headers = Array();
      let header = $(table + ' .csv-table__header th');
      header.each(function(i, v) {
          headers[i] = $(this).text();
      })
      return headers;
  }

  let validateRow = (el, headers, s) => {
      let $td = el,
          $th = headers[$td.index()],
          $span = $(el).find('span');
      let tdText = $td.find('div').text();
      // if the table head is not defined in ./rules we ignore it
      if (!s.hasOwnProperty($th)) {
          return 0;
      }
      // cells are allowed to be empty
      if (tdText == '') {
          $td.removeClass('error');
          return 0;
      }
      let allowedFormat = s[$th];
      let check = s[$th](tdText);
      if (!check) {
          $td.addClass('error');
          return 1;
      } else {
          $td.removeClass('error');
          $($span).contents().unwrap();
          return 0;
      };
  }

  let validateCell = (el, scheme) => {
      let currentTableHeader = getHeader('.csv-table');
      let s = readSelectedScheme() == 'v3' ? register_v3[scheme] : register_v2[scheme];
      validateRow(el, currentTableHeader, s);
  }

  let validateTable = (table, scheme) => {
      let totalErrors = 0;
      let currentTableHeader = getHeader(table);
      let trs = $(table + ' .csv-table__body').find('tr');
      let s = readSelectedScheme() == 'v3' ? register_v3[scheme] : register_v2[scheme];
      let missingHeaders = [];
      Object.keys(s).forEach(s => {
          if (!currentTableHeader.includes(s)) {
              missingHeaders.push(s);
          };
      });
      // Stop Validation if any header is missing
      // Ugly fix because of typo in scheme
      if (missingHeaders.length > 0 && (missingHeaders.length == 1 && missingHeaders[0] !== 'Steinmaterial' && missingHeaders[0] !== 'Steinamterial') ) {
          console.log(missingHeaders)
          missingHeaders = missingHeaders.join('<br>')
          new Noty({
              text: `<b>Die Validierung wurde abgebrochen.</b><br>
                  Folgende vom Schema verpflichtende Bezeichnungen existieren nicht in Ihrer Tabelle:<br><br>
                  ${missingHeaders} <br><br>
                  Korrigieren Sie bitte die Kopfzeile Ihrer Datei (und laden diese erneut hoch)
                  oder wählen Sie ein zur Datei passendes Validierungsschema.`,
              layout: 'bottomRight',
              type: 'warning',
              closeWith: ['button', 'click']
          }).show();
          document.getElementsByClassName('img__loading')[0].style.display = 'none'

          return false;
      } else {
          // walk through trs and tds
      trs.each(function(i, el) {
          let tds = $('td', this);
          tds.each(function() {
              let r = validateRow($(this), currentTableHeader, s);
              totalErrors = totalErrors + r;
          });
      });
      removeColsNotinScheme(currentTableHeader, s);
      informUser(totalErrors);
      document.getElementsByClassName('img__loading')[0].style.display = 'none'
      return totalErrors;
      }

  };
  readSelectedScheme()
  return { validateCell,validateTable }
}

export { validator };

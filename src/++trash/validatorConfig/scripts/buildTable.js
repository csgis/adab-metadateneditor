import {validator} from './validator';
import {paginate} from './paginate-table';
import {makeSafeForCSS,getFormattedTime} from './utils';
import {get_table_markup} from './tmpl/get_table_markup';
import {userGui} from './userGui';
import {selectBox} from './selectBox';

function isOverflown(element) {
    return element.scrollHeight > element.clientHeight || element.scrollWidth > element.clientWidth;
}

export default function buildTable(filename, headersArray, rows) {
  let id = makeSafeForCSS(filename);
  let appenToName = "-validiert"+getFormattedTime()+".csv";
  let filenameNew = filename.replace(".csv", appenToName);

  // reset the table holder and append new markup
  $('.tableholder').empty();
  $('.tableholder').append(get_table_markup(id,window.selectedVersion));
  let tHeader = $('.csv-table__header');
  let tBody = $('.csv-table__body');

  // Build Header
  let headerFragment = "";
  let collength = (headersArray.length);
  if (headersArray) {
    headersArray.forEach(function(header, index) {
      var className = makeSafeForCSS(headersArray[index]);
      headerFragment += '<th class="'+className+'">' + headersArray[index] + '</th>';
    });
    tHeader.html(headerFragment);
  }

  // Build Body
  var bodyString = "";
  Object.keys(rows).forEach(key => {
        let isEmpty = Object.values(rows[key]).every(x => (x === null || x === ''));

        if (!isEmpty){
          let rowsFragment = "";
          let item = "";
          Object.keys(rows[key]).forEach(c => {
            item = rows[key][c].replace(/"/g, '');
            rowsFragment += "<td class='item'><div class='item__content' contenteditable='true'>" + item + "</div></td>";

          })
          bodyString += "<tr>"+rowsFragment+"</tr>";

      }
  })
  tBody.append(bodyString);

  // Restart validation on focus Out
  $('#'+id+" td").focusout(function(){
    let v = validator();
    let selectedScheme = $( ".js_scheme_select option:selected" ).val();
    v.validateCell($(this),selectedScheme);
  });

  // Add pager to table
  paginate('#'+id);

  // Add UX Elements
  userGui(id,filenameNew,filename);

  // Autoselect scheme
  selectBox(filename);

  // hide loading
  $('.img__loading').hide();
  // Reset Input
  $('#fileinput').val('');

};

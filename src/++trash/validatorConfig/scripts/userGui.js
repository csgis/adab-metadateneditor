import {validator} from './validator';
import {createCheckbox} from './paginate-table';
import exportTableToCSV from './exportTable';
import printTableToReport from './printReport'
import clearFileInput from './utils';


function userGui(id,filenameNew,filename) {
    $('button.validate').click(function() {
      // reset the form
      document.getElementsByClassName('img__loading')[0].style.display = 'block'
      setTimeout(()=>{
        $( "button#js-validate" ).trigger( "click" );
      },200)
    });

    $('button.export').click(function(){
        exportTableToCSV(filenameNew,'#'+id)
    });

    $('button#js-generate').click(function(evt){
        evt.stopPropagation();
        evt.preventDefault();
        printTableToReport(filename);
    });


    $('button.printlist').click(function(evt){
        evt.stopPropagation();
        evt.preventDefault();
        printTableToReport(filename, "list");
    });
    
    $('button.printtable').click(function(evt){
        evt.stopPropagation();
        evt.preventDefault();
        printTableToReport(filename, "table");
    });

    $('button#js-validate').click(function(evt){
      document.getElementById("fileinput").value = "";
      let v = validator();
      let table = $('button.validate').data('id');
      let selectedScheme = $( ".js_scheme_select option:selected" ).val();
      let hasErrors = v.validateTable('#'+table,selectedScheme);
      if(hasErrors)
      $('.table__correct-hide').show();
    });

    $('button#report').click(function(){
        document.getElementsByClassName('img__loading')[0].style.display = 'block'
        $('#printmanager').removeClass('mfp-hide');
        // setTimeout(()=>{
        //   $( "button#js-generate" ).trigger( "click" );
        // },1000)
      });
}

export {userGui};

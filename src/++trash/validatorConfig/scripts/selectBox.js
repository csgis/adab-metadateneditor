import Noty from 'noty';

function selectBox(filename){
	let uploadedFile;
    let userFile = filename.toLowerCase();

    if (userFile.includes('befundbeschrei')){ uploadedFile = 'befundbeschrei'; }
    	else if (userFile.includes('proben')) { uploadedFile = 'proben'; }
    	else if (userFile.includes('foto')) { uploadedFile = 'foto'; }
    	else if (userFile.includes('profil')) { uploadedFile = 'profil'; }
    	else if (userFile.includes('planums')) { uploadedFile = 'planums'; }
      else if (userFile.includes('fund')) { uploadedFile = 'fundliste'; }
      else if (userFile.includes('skelett')) { uploadedFile = 'skelett'; }
      else if (userFile.includes('testfile')) { uploadedFile = 'testfile'; }
    	else { uploadedFile = ''; }

    let selectChoice = ".js_scheme_select [value*='"+uploadedFile.toLowerCase()+"']"
    let selectValueExists = 0 != $(selectChoice).length;

    if (selectValueExists) {
     new Noty({
                text: '<b>'+$(selectChoice).text()+'</b><br>wurde erkannt. Klicken Sie validieren.',
                layout: 'bottomRight',
                timeout: '3000',
                type: 'info'
            }).show();
      // try to select the correct scheme
      $(selectChoice).prop('selected', true);
			if(window.selectedVersion !== 'ohne')
      	$('button.validate').addClass("okay");
    }
}

export {selectBox};

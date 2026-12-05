

function get_table_markup (dataId, version) {
  if (version !== 'ohne') {
    var button = `<button class="validate" data-id="${dataId}">Validieren</button>`;
    var report =  `<button id="report" class="report">Print Report</button>`
    var select = `<select class="select form__choice js_scheme_select">
                <option value="befundbeschreibung">Schema: Befundbeschreibung</option>
                <option value="fotoliste">Schema: Fotoliste</option>
                <option value="fundliste">Schema: Fundliste</option>
                <option value="metadaten_vorgangsnr">Schema: Metadaten_vorgangsnr</option>
                <option value="planumsbeschreibung">Schema: Planumsbeschreibung</option>
                <option value="probenliste">Schema: Probenliste</option>
                <option value="profilbeschreibung">Schema: Profilbeschreibung</option>
                <option value="skelettbeschreibung">Schema: Skelettbeschreibung</option>
                <option value="testfile" style="display:none">Schema: Testfile</option>
              </select>`
  } else {
    var button = ``;
    var report =  `<button id="report" class="report" style="display:inline-block">Print Report</button>`;
    var select = ``;
  }

  return `<div class="pageaction"></div><div class="actions">
          ${select}
          ${button}
          <button id="export" class="export">Export CSV</button>
          ${report}</div>
          <table class="csv-table table-resizable" id="${dataId}"><button id="js-generate" class="hidden js-hidden">g</button> <button id="js-validate" class="hidden js-hidden">v</button>
            <thead>
              <tr class="csv-table__header">
                <th></th>
              </tr>
            </thead>
            <tbody class="csv-table__body">
            </tbody>
          </table>
        </div>`
}

export {get_table_markup}

function paginate(el) {
    var defaults = {
        perPage: 20,
        containerClass: 'pager',
        previousButtonClass: 'prev',
        nextButtonClass: 'next',
        spanClass: 'pageInfo',
        previousButtonText: '&#8249; Vorherige Seite',
        nextButtonText: 'Nächste Seite &#8250;',
        currentPage: 1
    };

    var settings = defaults;

    $(el).each(function() {
        var $rows = $('tbody tr', this);
        var pages = Math.ceil($rows.length / settings.perPage);

        var container = document.createElement('div');
        var bPrevious = document.createElement('button');
        var bNext = document.createElement('button');
        var of = document.createElement('span');

        bPrevious.innerHTML = settings.previousButtonText;
        bNext.innerHTML = settings.nextButtonText;

        container.className = settings.containerClass;
        bPrevious.className = settings.previousButtonClass;
        bNext.className = settings.nextButtonClass;
        of.className = settings.spanClass;

        bPrevious.style.marginRight = '8px';
        bNext.style.marginLeft = '8px';
        container.style.textAlign = "right";
        container.style.marginBottom = '20px';

        container.appendChild(bPrevious);
        container.appendChild( of );
        container.appendChild(bNext);

        $(this).before(container);

        update();
        createCheckbox(el);

        $(bNext).click(function() {
            if (settings.currentPage + 1 > pages) {
                settings.currentPage = pages;
            } else {
                settings.currentPage++;
            }

            update();
        });

        $(bPrevious).click(function() {
            if (settings.currentPage - 1 < 1) {
                settings.currentPage = 1;
            } else {
                settings.currentPage--;
            }

            update();
        });

        function update() {
            var from = ((settings.currentPage - 1) * settings.perPage) + 1;
            var to = from + settings.perPage - 1;

            if (to > $rows.length) {
                to = $rows.length;
            }

            // hide the table rows
            $rows.hide();
            $rows.slice((from - 1), to).show();

            // update page information
            of .innerHTML = from + ' bis ' + to + ' von ' + $rows.length + ' Zeilen';

            if ($rows.length <= settings.perPage) {
                //$(container).hide();
                $(container).show();
            } else {
                $(container).show();
            }
        }

        function createCheckbox(el) {
            let $table = $(el);
            // checkbox to toggle error rows
            let checkbox = `<div class="table__correct-hide" style="display:none">
                <input type="checkbox" name="correct_hide" id="correct_hide" class="js-correct_hide">
                <label for="correct_hide">Nur Probleme anzeigen</label></div>`;
            $(checkbox).insertAfter('.pager');
            let isCheck = false;
            $('.js-correct_hide').click(function() {
                isCheck = !isCheck;
                if (isCheck) {
                    $(el + " tr").show();
                    $(el + " tr:not(:has(td.error))").not('.csv-table__header').toggle();
                    $('.pager').hide();
                    $('.table__correct-hide').addClass('rightmar');
                } else {
                    update();
                    $('.table__correct-hide').removeClass('rightmar');
                }
            });
        }

    });

}

function createCheckbox() {};

export {
    paginate,
    createCheckbox
};
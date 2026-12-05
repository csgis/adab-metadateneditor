
import '../stylesheets/style.scss';
import '../stylesheets/noty.min.css'
import '../stylesheets/magnific-popup.min.css'
import 'promise-polyfill/src/polyfill';
import readSingleFile from './fileinput';
import {includes_poly} from './polyfills/includes_poly';
includes_poly();

window.selectedVersion = 'v3';

//  style header
$(window).scroll(function() {
    var scroll = $(window).scrollTop();
    if (scroll > 0) {
        $("#topbar").addClass("active");
    }
    else {
        $("#topbar").removeClass("active");
    }
});

// show help
$('.js-help').click(function(){
	$('#help').removeClass('mfp-hide');
})

$('.js-help').click(function(){
	$('#help').removeClass('mfp-hide');
})

$('.mfp-close').click(function(){
	$('.overlay').addClass('mfp-hide');
})


// Ployfill for IE Object
if (!Object.values) Object.values = o=>Object.keys(o).map(k=>o[k]);


// remove if not NEEDED

if (!Array.prototype.includes) {
  Object.defineProperty(Array.prototype, 'includes', {
    value: function(searchElement, fromIndex) {

      if (this == null) {
        throw new TypeError('"this" is null or not defined');
      }

      var o = Object(this);

      var len = o.length >>> 0;
      if (len === 0) {
        return false;
      }

      var n = fromIndex | 0;
      var k = Math.max(n >= 0 ? n : len - Math.abs(n), 0);

      function sameValueZero(x, y) {
        return x === y || (typeof x === 'number' && typeof y === 'number' && isNaN(x) && isNaN(y));
      }

      while (k < len) {

        if (sameValueZero(o[k], searchElement)) {
          return true;
        }
        k++;
      }

      return false;
    }
  });
}

if (!String.prototype.includes) {
  Object.defineProperty(String.prototype, 'includes', {
    value: function(search, start) {
      if (typeof start !== 'number') {
        start = 0
      }

      if (start + search.length > this.length) {
        return false
      } else {
        return this.indexOf(search, start) !== -1
      }
    }
  })
}

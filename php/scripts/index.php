<?php

$csvStr          = file('./../../../02  Material/gemeinde-kreis.csv');
$csvArr          = array_map('str_getcsv', $csvStr);
$outputDir       = './../generatedJsons';
$kreiseGemeinden = [];
$kreise          = [];
$gemeinden       = [];
$replaceUmlauts  = [
	'ö' => 'o',
	'ü' => 'u',
	'ä' => 'a',
];

#echo '<pre>';print_r( $csvArr );echo '</pre>';


// erstelle kreis > gemeinden assoziatives array
foreach( $csvArr as $dataset ){
	$gemeinde = $dataset[0];
	$kreis    = $dataset[2];
	
	$kreiseGemeinden[$kreis][] = $gemeinde;
	$gemeinden[]               = $gemeinde;
}

// erstelle array mit alle kreisen
$kreise = array_keys( $kreiseGemeinden );
sort( $kreise, SORT_STRING );

// sortiere gemeinden alphabetisch
foreach( $kreiseGemeinden as $kreis => $kreisGemeinden ){
	sort( $kreisGemeinden, SORT_STRING );	
	
	$kreiseGemeinden[$kreis] = $kreisGemeinden;
	
	#echo '<pre>';print_r( $gemeinden );echo '</pre>';
}

echo '<pre>';print_r( '$kreise:    ' . count($kreise) );echo '</pre>';
echo '<pre>';print_r( '$gemeinden: ' . count($gemeinden) );echo '</pre>';
echo '<hr />';

// output alle kreise
$kreiseJson = json_encode( $kreise, JSON_PRETTY_PRINT| JSON_UNESCAPED_UNICODE );
file_put_contents( $outputDir . '/landkreise.json', $kreiseJson );
echo '<pre>'; echo $kreiseJson; echo '</pre>';
echo '<hr />';

// output alle kreiseGemeinden
echo '<pre>';
foreach( $kreiseGemeinden as $kreis => $gemeinden ){
	echo '<b>'; echo $kreis; echo '</b><br />';
	$gemeindenJson = json_encode( $gemeinden, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE );
	
	// es dürfen keine sonderzeichen in den json files enthalten sein,
	// das klappt zwar lokal, online allerdings nicht
	$cleanKreisName = str_replace( array_keys( $replaceUmlauts ), array_values( $replaceUmlauts ), $kreis );
	
	$filename = 'gemeinden-' . str_replace(' ', '-', $cleanKreisName );
	$filename = str_replace('-', '_', $filename );
	file_put_contents( $outputDir . '/' .$filename . '.json', $gemeindenJson );
	echo $gemeindenJson;
	echo "\n";
}
echo '</pre>';
echo '<hr />';

echo '<pre>';print_r( $kreiseGemeinden );echo '</pre>';

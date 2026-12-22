/*
 * Open CMT Gene Table: shared search matching.
 *
 * The one place the search rules live. tools/build-exports.py inlines this
 * file into the data page, and cmt-blog-site's assets/js/gene-table-filter.js
 * carries a copy (tools/check-search-copy.py compares the two). Edit it here,
 * then copy it there.
 *
 * Rules:
 * - Case, accents, spaces, hyphens, dashes, and punctuation are ignored, so
 *   "CMT 1A", "CMT-1A", and "cmt1a" are the same search.
 * - Each word of a search must match in the row, from the start of a word:
 *   SORD finds the SORD gene, not the middle of "disorder", and CMT1 still
 *   finds CMT1A. A subtype typed in pieces ("CMT 1A", "CMT II KK") counts as
 *   one word, so "CMT 1A definitive" needs CMT1A, not CMT and 1A apart.
 * - Long names become short ones before the search is split (PHRASES):
 *   Charcot-Marie-Tooth is CMT, Dejerine-Sottas is DSS, hereditary motor and
 *   sensory neuropathy is HMSN. "Disease", "syndrome", "type", and
 *   "disorder" are dropped.
 * - Roman numerals after a type name become numbers (HSAN III is HSAN3), and
 *   older names become current ones (OLDER): HMSN 1 finds CMT1, HMSN III
 *   finds DSS, DI-CMT finds CMTDI.
 * - AD, AR, and XL (and "autosomal dominant", "autosomal recessive",
 *   "X-linked") match the row's inheritance, which the page marks with
 *   CMTGeneSearch.inheritance(), or a word that is exactly those letters,
 *   such as the AR gene.
 * - Duplication and deletion also find "extra copy" and "missing copy", and
 *   the subtypes they cause in PMP22 (CMT1A and HNPP).
 */
var CMTGeneSearch = ( function () {
	var has = function ( o, k ) {
		return Object.prototype.hasOwnProperty.call( o, k );
	};
	var SEP = '[\\s\\-\u2010-\u2015_/]+';
	var PHRASES = [
		[ new RegExp( 'hereditary' + SEP + 'motor' + SEP + 'and' + SEP + 'sensory' + SEP + 'neuropath(y|ies)', 'g' ), ' hmsn ' ],
		[ new RegExp( 'hereditary' + SEP + 'sensory' + SEP + 'and' + SEP + 'autonomic' + SEP + 'neuropath(y|ies)', 'g' ), ' hsan ' ],
		[ new RegExp( 'charcot' + SEP + 'marie' + SEP + 'tooth', 'g' ), ' cmt ' ],
		[ new RegExp( 'd[eé]j[eé]rine' + SEP + 'sottas', 'g' ), ' dss ' ],
		[ new RegExp( '\\b([dr])i' + SEP + 'cmt', 'g' ), ' cmt$1i ' ],
		[ new RegExp( 'autosomal' + SEP + 'dominant', 'g' ), ' ad ' ],
		[ new RegExp( 'autosomal' + SEP + 'recessive', 'g' ), ' ar ' ],
		[ new RegExp( '\\bx' + SEP + 'linked\\b', 'g' ), ' xl ' ],
		[ /\b(disease|syndrome|type|disorder)\b/g, ' ' ]
	];
	// Older name -> current name, both normalised. Only the start of a word
	// is rewritten, and only by the first entry that fits.
	var OLDER = [
		[ 'hmsn3', 'dss' ],
		[ 'hmsn2', 'cmt2' ],
		[ 'hmsn1', 'cmt1' ],
		[ 'hmsn', 'cmt' ],
		[ 'cmt1x', 'cmtx1' ],
		[ 'dicmt', 'cmtdi' ],
		[ 'ricmt', 'cmtri' ]
	];
	var NAME = /^(cmt[a-z]{0,2}|hmsn|hsan|hsn|dhmn|dss)$/;
	var ROMAN_RE = '(viii|vii|vi|iv|v|iii|ii|i)';
	var ROMAN = new RegExp( '^(hsan|hsn|hmsn|dhmn|cmt)' + ROMAN_RE + '([a-z]{0,2})$' );
	var NUMBER = new RegExp( '^([0-9]+|' + ROMAN_RE + ')[a-z]{0,2}$' );
	var NUM = { i: 1, ii: 2, iii: 3, iv: 4, v: 5, vi: 6, vii: 7, viii: 8 };
	var INHERIT = { ad: 'dominant', ar: 'recessive', xl: 'xlinked' };
	// PMP22's duplication is CMT1A and its deletion is HNPP.
	var WORDS = { duplication: [ 'extracopy', 'cmt1a' ], deletion: [ 'missingcopy', 'hnpp' ] };

	function squash( s ) {
		return String( s ).toLowerCase()
			.normalize( 'NFKD' ).replace( /[\u0300-\u036f]/g, '' )
			.replace( /[^a-z0-9]+/g, '' );
	}

	// Row text: lower case, no accents, words separated by "|".
	function prepare( s ) {
		return '|' + String( s ).toLowerCase()
			.normalize( 'NFKD' ).replace( /[\u0300-\u036f]/g, '' )
			.replace( /[^a-z0-9]+/g, '|' ) + '|';
	}

	// A marker word for a row's inheritance ("Recessive" -> zzinhrecessive),
	// added to its text, so AR matches the inheritance column only.
	function inheritance( label ) {
		return ' zzinh' + squash( label ) + ' ';
	}

	// A pattern that matches a normalised word from the start of a word,
	// ignoring the breaks between words.
	function pattern( f ) {
		return new RegExp( '\\|' + f.split( '' ).join( '\\|?' ) );
	}

	// Split a search into words, joining a type name and the number and
	// letters after it ("cmt 2 a" -> "cmt2a", "cmt ii kk" -> "cmtiikk").
	function words( query ) {
		var q = String( query ).toLowerCase().normalize( 'NFKD' ).replace( /[\u0300-\u036f]/g, '' );
		PHRASES.forEach( function ( p ) {
			q = q.replace( p[ 0 ], p[ 1 ] );
		} );
		var parts = q.split( /[\s,;]+/ ).map( squash ).filter( Boolean );
		var out = [];
		for ( var i = 0; i < parts.length; i++ ) {
			var w = parts[ i ];
			if ( NAME.test( w ) ) {
				var numbered = false;
				while ( i + 1 < parts.length ) {
					var next = parts[ i + 1 ];
					if ( ! numbered && NUMBER.test( next ) ) {
						numbered = true;
					} else if ( ! ( next.length <= 2 && /^[a-z]+$/.test( next ) && ( numbered || next.length === 1 ) ) ) {
						break;
					}
					w += next;
					i++;
				}
			}
			out.push( w );
		}
		return out;
	}

	// The patterns one word is tried in.
	function forms( w ) {
		if ( has( INHERIT, w ) ) {
			return [ new RegExp( '\\|zzinh' + INHERIT[ w ] + '\\|' ), new RegExp( '\\|' + w + '\\|' ) ];
		}
		var out = [ w ];
		if ( has( WORDS, w ) ) {
			out = out.concat( WORDS[ w ] );
		}
		var f = w;
		var m = f.match( ROMAN );
		if ( m ) {
			f = m[ 1 ] + NUM[ m[ 2 ] ] + m[ 3 ];
			out.push( f );
		}
		for ( var i = 0; i < OLDER.length; i++ ) {
			if ( f.indexOf( OLDER[ i ][ 0 ] ) === 0 ) {
				out.push( OLDER[ i ][ 1 ] + f.slice( OLDER[ i ][ 0 ].length ) );
				break;
			}
		}
		return out.map( pattern );
	}

	function any( hay, list ) {
		for ( var i = 0; i < list.length; i++ ) {
			if ( list[ i ].test( hay ) ) {
				return true;
			}
		}
		return false;
	}

	// An element's text with a space between text nodes. textContent runs
	// table cells and lines together ("2NDominant"), which hides word starts.
	function text( el ) {
		var out = [];
		var walk = el.ownerDocument.createTreeWalker( el, 4 );
		while ( walk.nextNode() ) {
			out.push( walk.currentNode.nodeValue );
		}
		return out.join( ' ' );
	}

	return {
		// Prepare a row's text once, when the page loads.
		prepare: prepare,
		inheritance: inheritance,
		text: text,
		// A test for one search, or null when the search is empty.
		matcher: function ( query ) {
			var list = words( query || '' ).map( forms );
			if ( ! list.length ) {
				return null;
			}
			return function ( hay ) {
				return list.every( function ( f ) {
					return any( hay, f );
				} );
			};
		}
	};
}() );

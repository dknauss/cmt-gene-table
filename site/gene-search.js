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
 * - A search matches from the start of a word: SORD finds the SORD gene, not
 *   the middle of "disorder", and CMT1 still finds CMT1A.
 * - The words "autosomal", "disease", "syndrome", "type", and "disorder" are
 *   dropped from the search, so "Charcot-Marie-Tooth disease type 1A" finds
 *   CMT1A and "autosomal recessive" finds every recessive row.
 * - Roman numerals after a type name become numbers (HSAN III is HSAN3), and
 *   older names become current ones (OLDER below): HMSN 1 finds CMT1,
 *   Dejerine-Sottas finds DSS, DI-CMT finds CMTDI.
 * - Duplication and deletion also find "extra copy" and "missing copy".
 * - AD, AR, and XL find inheritance (dominant, recessive, X-linked), or a
 *   word that is exactly those letters, such as the AR gene.
 * - A name split before a short tail ("CMT 1A", "HSAN III") is searched as
 *   one word when that word is on the page. Otherwise a row matches when the
 *   whole search, or each of its words, matches somewhere in the row
 *   ("dominant strong").
 */
var CMTGeneSearch = ( function () {
	// Older name -> current name, both normalised. Only the start of a search
	// is rewritten, and only by the first entry that fits.
	var OLDER = [
		[ 'hereditarymotorandsensoryneuropathy', 'cmt' ],
		[ 'charcotmarietooth', 'cmt' ],
		[ 'dejerinesottas', 'dss' ],
		[ 'hmsn3', 'dss' ],
		[ 'hmsn2', 'cmt2' ],
		[ 'hmsn1', 'cmt1' ],
		[ 'hmsn', 'cmt' ],
		[ 'cmt1x', 'cmtx1' ],
		[ 'dicmt', 'cmtdi' ],
		[ 'ricmt', 'cmtri' ]
	];
	var FILLER = /\b(autosomal|disease|syndrome|type|disorder)\b/g;
	var ROMAN = /^(hsan|hsn|hmsn|dhmn|cmt)(viii|vii|vi|iv|v|iii|ii|i)([a-z]?)$/;
	var NUM = { i: 1, ii: 2, iii: 3, iv: 4, v: 5, vi: 6, vii: 7, viii: 8 };
	var ABBR = { ad: 'dominant', ar: 'recessive', xl: 'xlinked' };
	// Words patients use that the table puts another way.
	var WORDS = { duplication: 'extracopy', deletion: 'missingcopy' };

	function squash( s ) {
		return String( s ).toLowerCase()
			.normalize( 'NFKD' ).replace( /[\u0300-\u036f]/g, '' )
			.replace( /[^a-z0-9]+/g, '' );
	}

	// Row text: lower case, no accents, words separated by "|".
	function prepare( s ) {
		return '|' + String( s ).toLowerCase()
			.normalize( 'NFKD' ).replace( /[\u0300-\u036f]/g, '' )
			.replace( /[^a-z0-9]+/g, '|' );
	}

	// The forms one search word or phrase is tried in.
	function forms( text ) {
		var out = [];
		function add( f ) {
			if ( f && out.indexOf( f ) === -1 ) {
				out.push( f );
			}
		}
		var exact = squash( text );
		if ( ABBR[ exact ] ) {
			return [ new RegExp( '\\|' + ABBR[ exact ].split( '' ).join( '\\|?' ) ), new RegExp( '\\|' + exact + '(\\||$)' ) ];
		}
		add( exact );
		add( WORDS[ exact ] );
		add( squash( text.toLowerCase().replace( FILLER, ' ' ) ) );
		out.slice().forEach( function ( f ) {
			var m = f.match( ROMAN );
			if ( m ) {
				f = m[ 1 ] + NUM[ m[ 2 ] ] + m[ 3 ];
				add( f );
			}
			for ( var i = 0; i < OLDER.length; i++ ) {
				if ( f.indexOf( OLDER[ i ][ 0 ] ) === 0 ) {
					add( OLDER[ i ][ 1 ] + f.slice( OLDER[ i ][ 0 ].length ) );
					break;
				}
			}
		} );
		// A pattern for each form: from the start of a word, ignoring the
		// breaks between words.
		return out.map( function ( f ) {
			return new RegExp( '\\|' + f.split( '' ).join( '\\|?' ) );
		} );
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
		text: text,
		// A test for one search, or null when the search is empty. corpus is
		// every prepared row on the page, in both tables, so a search means
		// the same thing in each.
		matcher: function ( query, corpus ) {
			query = String( query || '' ).trim();
			var whole = query ? forms( query ) : [];
			if ( ! whole.length ) {
				return null;
			}
			var words = query.split( /\s+/ ).map( forms ).filter( function ( f ) {
				return f.length;
			} );
			var parts = query.split( /\s+/ );
			var tail = parts.length > 1 && parts.slice( 1 ).every( function ( w ) {
				return squash( w ).length <= 3;
			} );
			var joined = words.length < 2 || ( tail && ( corpus || [] ).some( function ( hay ) {
				return any( hay, whole );
			} ) );
			if ( joined ) {
				return function ( hay ) {
					return any( hay, whole );
				};
			}
			return function ( hay ) {
				return any( hay, whole ) || words.every( function ( f ) {
					return any( hay, f );
				} );
			};
		}
	};
}() );

/*!
 * -------------------------------------------------------------------------- *
 *                                                                            *
 *    Kokopu - A JavaScript/TypeScript chess library.                         *
 *    <https://www.npmjs.com/package/kokopu>                                  *
 *    Copyright (C) 2018-2027  Yoann Le Montagner <yo35 -at- melix.net>       *
 *                                                                            *
 *    Kokopu is free software: you can redistribute it and/or                 *
 *    modify it under the terms of the GNU Lesser General Public License      *
 *    as published by the Free Software Foundation, either version 3 of       *
 *    the License, or (at your option) any later version.                     *
 *                                                                            *
 *    Kokopu is distributed in the hope that it will be useful,               *
 *    but WITHOUT ANY WARRANTY; without even the implied warranty of          *
 *    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the            *
 *    GNU Lesser General Public License for more details.                     *
 *                                                                            *
 *    You should have received a copy of the GNU Lesser General               *
 *    Public License along with this program. If not, see                     *
 *    <http://www.gnu.org/licenses/>.                                         *
 *                                                                            *
 * -------------------------------------------------------------------------- */


const { exception, MoveDescriptor, Position, isMoveDescriptor } = require('../dist/lib/index');
const assert = require('node:assert/strict');


function makeDescriptor(from, to) {

    // +---+---+---+---+---+---+---+---+
    // |   | n | b |   | k |   | n | r |
    // +---+---+---+---+---+---+---+---+
    // | P | p | q | p |   |   |   | p |
    // +---+---+---+---+---+---+---+---+
    // |   |   |   |   | p |   |   |   |
    // +---+---+---+---+---+---+---+---+
    // |   |   |   |   |   | p | P |   |
    // +---+---+---+---+---+---+---+---+
    // |   |   |   |   |   |   |   |   |
    // +---+---+---+---+---+---+---+---+
    // |   |   | Q |   |   |   |   |   |
    // +---+---+---+---+---+---+---+---+
    // |   | P |   |   | P | P |   | P |
    // +---+---+---+---+---+---+---+---+
    // | R | N | B |   | K |   |   | R |
    // +---+---+---+---+---+---+---+---+
    // w K f6

    const position = new Position('1nb1k1nr/Ppqp3p/4p3/5pP1/8/2Q5/1P1PPP1P/RNB1K2R w K f6 0 1');
    return position.isMoveLegal(from, to);
}


describe('Illegal move', () => {
    it('Status?', () => { assert.deepEqual(makeDescriptor('c1', 'a3'), false); });
});


function testIsMoveDescriptor(descriptor) {
    assert(descriptor instanceof MoveDescriptor);
    assert.deepEqual(isMoveDescriptor(descriptor), true);
}


describe('Normal move', () => {

    function doIt(label, action) {
        it(label, () => {
            const preDescriptor = makeDescriptor('b1', 'a3');
            assert.deepEqual(preDescriptor.status, 'regular');
            const descriptor = preDescriptor();
            action(descriptor);
        });
    }
    const { IllegalArgument } = exception;

    doIt('Is descriptor?', testIsMoveDescriptor);
    doIt('Is castling?', descriptor => assert.deepEqual(descriptor.isCastling(), false));
    doIt('Is en-passant?', descriptor => assert.deepEqual(descriptor.isEnPassant(), false));
    doIt('Is capture?', descriptor => assert.deepEqual(descriptor.isCapture(), false));
    doIt('Is promotion?', descriptor => assert.deepEqual(descriptor.isPromotion(), false));

    doIt('Square from', descriptor => assert.deepEqual(descriptor.from(), 'b1'));
    doIt('Square to', descriptor => assert.deepEqual(descriptor.to(), 'a3'));
    doIt('Color', descriptor => assert.deepEqual(descriptor.color(), 'w'));
    doIt('Moving piece', descriptor => assert.deepEqual(descriptor.movingPiece(), 'n'));
    doIt('Moving colored piece', descriptor => assert.deepEqual(descriptor.movingColoredPiece(), 'wn'));
    doIt('Captured piece', descriptor => assert.throws(() => descriptor.capturedPiece(), IllegalArgument));
    doIt(
        'Captured colored piece',
        descriptor => assert.throws(() => descriptor.capturedColoredPiece(), IllegalArgument),
    );
    doIt('Rook from', descriptor => assert.throws(() => descriptor.rookFrom(), IllegalArgument));
    doIt('Rook to', descriptor => assert.throws(() => descriptor.rookTo(), IllegalArgument));
    doIt('En-passant square', descriptor => assert.throws(() => descriptor.enPassantSquare(), IllegalArgument));
    doIt('Promotion', descriptor => assert.throws(() => descriptor.promotion(), IllegalArgument));
    doIt('Colored promotion', descriptor => assert.throws(() => descriptor.coloredPromotion(), IllegalArgument));
    doIt('To string', descriptor => assert.deepEqual(descriptor.toString(), 'b1a3'));
});


describe('Normal move with capture', () => {

    function doIt(label, action) {
        it(label, () => {
            const preDescriptor = makeDescriptor('c3', 'c7');
            assert.deepEqual(preDescriptor.status, 'regular');
            const descriptor = preDescriptor();
            action(descriptor);
        });
    }
    const { IllegalArgument } = exception;

    doIt('Is descriptor?', testIsMoveDescriptor);
    doIt('Is castling?', descriptor => assert.deepEqual(descriptor.isCastling(), false));
    doIt('Is en-passant?', descriptor => assert.deepEqual(descriptor.isEnPassant(), false));
    doIt('Is capture?', descriptor => assert.deepEqual(descriptor.isCapture(), true));
    doIt('Is promotion?', descriptor => assert.deepEqual(descriptor.isPromotion(), false));

    doIt('Square from', descriptor => assert.deepEqual(descriptor.from(), 'c3'));
    doIt('Square to', descriptor => assert.deepEqual(descriptor.to(), 'c7'));
    doIt('Color', descriptor => assert.deepEqual(descriptor.color(), 'w'));
    doIt('Moving piece', descriptor => assert.deepEqual(descriptor.movingPiece(), 'q'));
    doIt('Moving colored piece', descriptor => assert.deepEqual(descriptor.movingColoredPiece(), 'wq'));
    doIt('Captured piece', descriptor => assert.deepEqual(descriptor.capturedPiece(), 'q'));
    doIt('Captured colored piece', descriptor => assert.deepEqual(descriptor.capturedColoredPiece(), 'bq'));
    doIt('Rook from', descriptor => assert.throws(() => descriptor.rookFrom(), IllegalArgument));
    doIt('Rook to', descriptor => assert.throws(() => descriptor.rookTo(), IllegalArgument));
    doIt('En-passant square', descriptor => assert.throws(() => descriptor.enPassantSquare(), IllegalArgument));
    doIt('Promotion', descriptor => assert.throws(() => descriptor.promotion(), IllegalArgument));
    doIt('Colored promotion', descriptor => assert.throws(() => descriptor.coloredPromotion(), IllegalArgument));
    doIt('To string', descriptor => assert.deepEqual(descriptor.toString(), 'c3c7'));
});


describe('Castling move', () => {

    function doIt(label, action) {
        it(label, () => {
            const preDescriptor = makeDescriptor('e1', 'g1');
            assert.deepEqual(preDescriptor.status, 'regular');
            const descriptor = preDescriptor();
            action(descriptor);
        });
    }
    const { IllegalArgument } = exception;

    doIt('Is descriptor?', testIsMoveDescriptor);
    doIt('Is castling?', descriptor => assert.deepEqual(descriptor.isCastling(), true));
    doIt('Is en-passant?', descriptor => assert.deepEqual(descriptor.isEnPassant(), false));
    doIt('Is capture?', descriptor => assert.deepEqual(descriptor.isCapture(), false));
    doIt('Is promotion?', descriptor => assert.deepEqual(descriptor.isPromotion(), false));

    doIt('Square from', descriptor => assert.deepEqual(descriptor.from(), 'e1'));
    doIt('Square to', descriptor => assert.deepEqual(descriptor.to(), 'g1'));
    doIt('Color', descriptor => assert.deepEqual(descriptor.color(), 'w'));
    doIt('Moving piece', descriptor => assert.deepEqual(descriptor.movingPiece(), 'k'));
    doIt('Moving colored piece', descriptor => assert.deepEqual(descriptor.movingColoredPiece(), 'wk'));
    doIt('Captured piece', descriptor => assert.throws(() => descriptor.capturedPiece(), IllegalArgument));
    doIt(
        'Captured colored piece',
        descriptor => assert.throws(() => descriptor.capturedColoredPiece(), IllegalArgument),
    );
    doIt('Rook from', descriptor => assert.deepEqual(descriptor.rookFrom(), 'h1'));
    doIt('Rook to', descriptor => assert.deepEqual(descriptor.rookTo(), 'f1'));
    doIt('En-passant square', descriptor => assert.throws(() => descriptor.enPassantSquare(), IllegalArgument));
    doIt('Promotion', descriptor => assert.throws(() => descriptor.promotion(), IllegalArgument));
    doIt('Colored promotion', descriptor => assert.throws(() => descriptor.coloredPromotion(), IllegalArgument));
    doIt('To string', descriptor => assert.deepEqual(descriptor.toString(), 'e1g1O'));
});


describe('En-passant move', () => {

    function doIt(label, action) {
        it(label, () => {
            const preDescriptor = makeDescriptor('g5', 'f6');
            assert.deepEqual(preDescriptor.status, 'regular');
            const descriptor = preDescriptor();
            action(descriptor);
        });
    }
    const { IllegalArgument } = exception;

    doIt('Is descriptor?', testIsMoveDescriptor);
    doIt('Is castling?', descriptor => assert.deepEqual(descriptor.isCastling(), false));
    doIt('Is en-passant?', descriptor => assert.deepEqual(descriptor.isEnPassant(), true));
    doIt('Is capture?', descriptor => assert.deepEqual(descriptor.isCapture(), true));
    doIt('Is promotion?', descriptor => assert.deepEqual(descriptor.isPromotion(), false));

    doIt('Square from', descriptor => assert.deepEqual(descriptor.from(), 'g5'));
    doIt('Square to', descriptor => assert.deepEqual(descriptor.to(), 'f6'));
    doIt('Color', descriptor => assert.deepEqual(descriptor.color(), 'w'));
    doIt('Moving piece', descriptor => assert.deepEqual(descriptor.movingPiece(), 'p'));
    doIt('Moving colored piece', descriptor => assert.deepEqual(descriptor.movingColoredPiece(), 'wp'));
    doIt('Captured piece', descriptor => assert.deepEqual(descriptor.capturedPiece(), 'p'));
    doIt('Captured colored piece', descriptor => assert.deepEqual(descriptor.capturedColoredPiece(), 'bp'));
    doIt('Rook from', descriptor => assert.throws(() => descriptor.rookFrom(), IllegalArgument));
    doIt('Rook to', descriptor => assert.throws(() => descriptor.rookTo(), IllegalArgument));
    doIt('En-passant square', descriptor => assert.deepEqual(descriptor.enPassantSquare(), 'f5'));
    doIt('Promotion', descriptor => assert.throws(() => descriptor.promotion(), IllegalArgument));
    doIt('Colored promotion', descriptor => assert.throws(() => descriptor.coloredPromotion(), IllegalArgument));
    doIt('To string', descriptor => assert.deepEqual(descriptor.toString(), 'g5f6'));
});


describe('Promotion move', () => {

    function doIt(label, action) {
        it(label, () => {
            const preDescriptor = makeDescriptor('a7', 'a8');
            assert.deepEqual(preDescriptor.status, 'promotion');
            const descriptor = preDescriptor('q');
            action(descriptor);
        });
    }
    const { IllegalArgument } = exception;

    doIt('Is descriptor?', testIsMoveDescriptor);
    doIt('Is castling?', descriptor => assert.deepEqual(descriptor.isCastling(), false));
    doIt('Is en-passant?', descriptor => assert.deepEqual(descriptor.isEnPassant(), false));
    doIt('Is capture?', descriptor => assert.deepEqual(descriptor.isCapture(), false));
    doIt('Is promotion?', descriptor => assert.deepEqual(descriptor.isPromotion(), true));

    doIt('Square from', descriptor => assert.deepEqual(descriptor.from(), 'a7'));
    doIt('Square to', descriptor => assert.deepEqual(descriptor.to(), 'a8'));
    doIt('Color', descriptor => assert.deepEqual(descriptor.color(), 'w'));
    doIt('Moving piece', descriptor => assert.deepEqual(descriptor.movingPiece(), 'p'));
    doIt('Moving colored piece', descriptor => assert.deepEqual(descriptor.movingColoredPiece(), 'wp'));
    doIt('Captured piece', descriptor => assert.throws(() => descriptor.capturedPiece(), IllegalArgument));
    doIt(
        'Captured colored piece',
        descriptor => assert.throws(() => descriptor.capturedColoredPiece(), IllegalArgument),
    );
    doIt('Rook from', descriptor => assert.throws(() => descriptor.rookFrom(), IllegalArgument));
    doIt('Rook to', descriptor => assert.throws(() => descriptor.rookTo(), IllegalArgument));
    doIt('En-passant square', descriptor => assert.throws(() => descriptor.enPassantSquare(), IllegalArgument));
    doIt('Promotion', descriptor => assert.deepEqual(descriptor.promotion(), 'q'));
    doIt('Colored promotion', descriptor => assert.deepEqual(descriptor.coloredPromotion(), 'wq'));
    doIt('To string', descriptor => assert.deepEqual(descriptor.toString(), 'a7a8Q'));
});


describe('Promotion move with capture', () => {

    function doIt(label, action) {
        it(label, () => {
            const preDescriptor = makeDescriptor('a7', 'b8');
            assert.deepEqual(preDescriptor.status, 'promotion');
            const descriptor = preDescriptor('r');
            action(descriptor);
        });
    }
    const { IllegalArgument } = exception;

    doIt('Is descriptor?', testIsMoveDescriptor);
    doIt('Is castling?', descriptor => assert.deepEqual(descriptor.isCastling(), false));
    doIt('Is en-passant?', descriptor => assert.deepEqual(descriptor.isEnPassant(), false));
    doIt('Is capture?', descriptor => assert.deepEqual(descriptor.isCapture(), true));
    doIt('Is promotion?', descriptor => assert.deepEqual(descriptor.isPromotion(), true));

    doIt('Square from', descriptor => assert.deepEqual(descriptor.from(), 'a7'));
    doIt('Square to', descriptor => assert.deepEqual(descriptor.to(), 'b8'));
    doIt('Color', descriptor => assert.deepEqual(descriptor.color(), 'w'));
    doIt('Moving piece', descriptor => assert.deepEqual(descriptor.movingPiece(), 'p'));
    doIt('Moving colored piece', descriptor => assert.deepEqual(descriptor.movingColoredPiece(), 'wp'));
    doIt('Captured piece', descriptor => assert.deepEqual(descriptor.capturedPiece(), 'n'));
    doIt('Captured colored piece', descriptor => assert.deepEqual(descriptor.capturedColoredPiece(), 'bn'));
    doIt('Rook from', descriptor => assert.throws(() => descriptor.rookFrom(), IllegalArgument));
    doIt('Rook to', descriptor => assert.throws(() => descriptor.rookTo(), IllegalArgument));
    doIt('En-passant square', descriptor => assert.throws(() => descriptor.enPassantSquare(), IllegalArgument));
    doIt('Promotion', descriptor => assert.deepEqual(descriptor.promotion(), 'r'));
    doIt('Colored promotion', descriptor => assert.deepEqual(descriptor.coloredPromotion(), 'wr'));
    doIt('To string', descriptor => assert.deepEqual(descriptor.toString(), 'a7b8R'));
});

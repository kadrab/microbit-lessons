#!/usr/bin/env node
// Sequential button events and commanded angles only. No physical movement or timing is measured.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const stems = [
    '01-iki-durak', '02-aceleci-piko', '03-uc-selam',
    '04-zar-hangi-durak', '05-uc-yolculuk', '06-fuar-tabelasi',
];
const read = (folder, filename) => fs.readFileSync(path.join(__dirname, folder, filename), 'utf8');
const center = 'P0:90', yellow = 'P0:45', blue = 'P0:135', wait = 'pause:500';
const stopFor = n => n <= 3 ? yellow : blue;
const number = n => 'show:' + n;
const roll = n => 'roll:' + n;

function splitSource(source) {
    const match = source.match(/^(\/\*[\s\S]*?\*\/)([\s\S]*)$/);
    assert.ok(match, 'missing leading task card');
    if (match[2].trim()) assert.match(match[2], /^\n\n\S/);
    return {card: match[1], code: match[2].trim()};
}

// Each teaching block is represented by one source line in this week's MakeCode programs.
// Placement and indentation may differ. Pins, values, conditions and counts must match.
function suppliedLines(code) {
    return code.split('\n').map(line => line.trim()).filter(Boolean).sort();
}
function startupLines(code) {
    return code.split('\n').filter(line => /^(?:sayi = 0|pins\.|let sayi)/.test(line));
}

function load(code, task) {
    const trace = [], events = new Map();
    let draws = [];
    const context = vm.createContext({
        AnalogPin: {P0: 'P0'}, Button: {A: 'A', B: 'B'},
        pins: {servoWritePin(pin, angle) {
            assert.equal(pin, 'P0');
            assert.ok([45, 90, 135].includes(angle));
            trace.push(pin + ':' + angle);
        }},
        basic: {
            pause: ms => trace.push('pause:' + ms),
            showNumber: n => trace.push(number(n)),
        },
        input: {onButtonPressed(button, handler) {
            assert.ok(!events.has(button), 'duplicate button event');
            events.set(button, handler);
        }},
        randint(min, max) {
            assert.deepEqual([min, max], [1, 6]);
            assert.ok(draws.length, 'unexpected random draw');
            const n = draws.shift();
            trace.push(roll(n));
            return n;
        },
    });
    vm.runInContext(code, context, {timeout: 1000});
    assert.deepEqual(trace, [center], 'startup commands');
    assert.deepEqual([...events.keys()].sort(), [1, 6].includes(task) ? ['A', 'B'] : ['A']);
    if (task >= 4) assert.equal(vm.runInContext('sayi', context), 0);
    return {
        press(button, values, expected, saved) {
            draws = [...values];
            trace.length = 0;
            context.handlePress = events.get(button);
            vm.runInContext('handlePress()', context, {timeout: 1000});
            assert.deepEqual(draws, [], 'missing random draw');
            assert.deepEqual(trace, expected, 'expected commands for ' + button + ' with rolls ' + values);
            if (saved !== undefined) assert.equal(vm.runInContext('sayi', context), saved);
        },
    };
}

function expectedTrips(values) {
    return values.flatMap(n => [center, wait, roll(n), number(n), stopFor(n), wait]);
}

for (const [index, stem] of stems.entries()) {
    const task = index + 1;
    const child = splitSource(read('etkinlikler', stem + '-cocuklar.js'));
    const solution = splitSource(read('cozumler', stem + '-cozum.js'));
    assert.equal(child.card, solution.card, 'child and solution cards must match');
    if (task === 6) {
        assert.equal(child.code, '', 'homework starter must be comment-only');
    } else {
        assert.deepEqual(suppliedLines(child.code), suppliedLines(solution.code), 'move-only inventory');
        assert.deepEqual(startupLines(child.code), startupLines(solution.code), 'fixed startup');
        assert.notEqual(child.code, solution.code, 'guided starter must require a move');
        load(child.code, task);
    }
    const model = load(solution.code, task);
    if (task === 1) {
        for (const button of ['A', 'B', 'B', 'A']) {
            model.press(button, [], [button === 'A' ? yellow : blue]);
        }
    } else if (task === 2) {
        model.press('A', [], [yellow, wait, blue]);
    } else if (task === 3) {
        const sweep = [yellow, wait, blue, wait];
        model.press('A', [], [...sweep, ...sweep, ...sweep, center]);
    } else if (task === 4) {
        for (const n of [1, 2, 3, 4, 4, 5, 6, 1]) {
            model.press('A', [n], [roll(n), number(n), stopFor(n)], n);
        }
    } else {
        if (task === 6) model.press('B', [], [number(0), center], 0);
        // Reuse one running program so later games must replace the previous result.
        for (let a = 1; a <= 6; a++) {
            for (let b = 1; b <= 6; b++) {
                for (let c = 1; c <= 6; c++) {
                    const values = [a, b, c];
                    const expected = expectedTrips(values);
                    if (task === 6) expected.push(center);
                    model.press('A', values, expected, c);
                    if (task === 6) {
                        model.press('B', [], [number(c), stopFor(c)], c);
                        model.press('B', [], [number(c), stopFor(c)], c);
                    }
                }
            }
        }
    }
    console.log('PASS ' + stem);
}
console.log('PASS six solutions, five matching guided inventories and one comment-only starter.');
console.log('Checked all 216 three-roll sequences in both tasks 05 and 06, including repeated rolls and B recall.');
console.log('Scope: local mocked API calls, one button event at a time.');

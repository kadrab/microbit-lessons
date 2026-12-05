#!/usr/bin/env node
// Simulates one button event or one pass of "forever" at a time.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const stems = ['01-fan-provasi', '02-olcumu-hatirla', '03-sicak-mi',
    '04-bes-nobet', '05-kararsiz-fan', '06-sera-bekcisi'];
const on = 'P0=1', off = 'P0=0';
const read = n => 'P1:' + n;
const show = n => 'display:' + n;
// Include the actual output level during each pause. A silent middle-band decision retains it.
const wait = level => 'wait:1000@' + level;

function parts(folder, name) {
    const source = fs.readFileSync(path.join(__dirname, folder, name), 'utf8');
    const match = source.match(/^(\/\*[\s\S]*?\*\/)([\s\S]*)$/);
    assert.ok(match, name);
    return {card: match[1], code: match[2].trim()};
}

function model(code, task, reference) {
    const trace = [];
    const handlers = new Map();
    let samples = task >= 3 ? [reference] : [];
    let level;
    function register(key, handle) {
        assert.ok(!handlers.has(key), 'duplicate event ' + key);
        handlers.set(key, handle);
    }
    const context = vm.createContext({
        AnalogPin: {P1: 'P1'}, DigitalPin: {P0: 'P0'}, Button: {A: 'A', B: 'B'},
        IconNames: {Yes: 'yes', No: 'no'}, input: {onButtonPressed: register},
        pins: {
            digitalWritePin(pin, value) {
                assert.equal(pin, 'P0');
                assert.ok(value === 0 || value === 1);
                level = value;
                trace.push('P0=' + value);
            },
            analogReadPin(pin) {
                assert.equal(pin, 'P1');
                assert.ok(samples.length, 'unexpected sensor read');
                const value = samples.shift();
                trace.push(read(value));
                return value;
            },
        },
        basic: {
            showNumber: n => trace.push(show(n)),
            showIcon: icon => trace.push('icon:' + icon),
            pause: ms => trace.push('wait:' + ms + '@' + level),
            forever: handle => register('tick', handle),
        },
    });
    const run = js => vm.runInContext(js, context, {timeout: 1000});
    run(code);
    assert.deepEqual(samples, [], 'initial raw reference');
    assert.deepEqual(trace, task >= 3 ? [off, read(reference)] : [off], 'startup commands');
    const expectedEvents = task === 6 ? ['A', 'B', 'tick'] : task === 2 ? ['A', 'B'] : ['A'];
    assert.deepEqual([...handlers.keys()].sort(), expectedEvents);
    if (task >= 3) assert.equal(run('referans'), reference);
    if (task === 6) assert.equal(run('olcum'), reference);
    return {
        event(name, values = []) {
            samples = [...values];
            trace.length = 0;
            context.handle = handlers.get(name);
            run('handle()');
            assert.deepEqual(samples, [], 'read every supplied sample exactly once');
            return [...trace];
        },
        level: () => level,
    };
}

function sameInventory(code) {
    return code.split('\n').map(s => s.trim()).filter(Boolean).sort();
}
function startup(code) {
    return code.split('\n').filter(s => /^(let |pins\.|referans = |olcum = )/.test(s));
}

function checkSolution(code, task, reference) {
    const board = model(code, task, reference);
    const press = (event, input, expected) => assert.deepEqual(board.event(event, input), expected);
    if (task === 1) {
        for (let run = 0; run < 2; run++) press('A', [], [on, wait(1), off]);
    } else if (task === 2) {
        press('B', [], [show(0)]);
        for (const n of [reference, reference + 12, reference - 9]) {
            press('A', [n], [read(n), show(n)]);
            press('B', [], [show(n)]);
            press('B', [], [show(n)]);
        }
    } else if (task === 3) {
        for (const delta of [19, 20, 21, -1]) {
            const n = reference + delta;
            press('A', [n], [read(n), show(n), delta >= 20 ? 'icon:yes' : 'icon:no']);
            assert.equal(board.level(), 0);
        }
    } else {
        if (task === 6) {
            press('A', [], [show(reference)]);
            press('B', [], [show(reference)]);
        }
        // Exercise both directions through the same intermediate reading, exact
        // boundaries, and a still-hot final round that must be shut down in 04/05.
        let level = 0;
        for (const deltas of [[15, 20, 15, 10, 15], [11, 21, 19, 9, 20]]) {
            const samples = deltas.map(d => reference + d);
            const expected = [];
            for (const [i, delta] of deltas.entries()) {
                const n = samples[i];
                const tick = [read(n)];
                if (delta >= 20) {
                    level = 1;
                    tick.push(on);
                } else if (task === 4 || delta <= 10) {
                    level = 0;
                    tick.push(off);
                }
                tick.push(wait(level));
                if (task === 6) {
                    press('tick', [n], tick);
                    press('A', [], [show(n)]);
                    press('B', [], [show(reference)]);
                    assert.equal(board.level(), level, 'buttons preserve fan output');
                } else {
                    expected.push(...tick);
                }
            }
            if (task !== 6) {
                press('A', samples, [...expected, off]);
                assert.equal(board.level(), 0);
                level = 0;
            }
        }
    }
}

for (const [index, stem] of stems.entries()) {
    const task = index + 1;
    const child = parts('etkinlikler', stem + '-cocuklar.js');
    const answer = parts('cozumler', stem + '-cozum.js');
    assert.equal(child.card, answer.card, 'matching task cards');
    if (task === 6) {
        assert.equal(child.code, '', 'independent homework');
    } else {
        assert.deepEqual(sameInventory(child.code), sameInventory(answer.code), 'move-only blocks');
        assert.deepEqual(startup(child.code), startup(answer.code), 'fixed startup');
        assert.notEqual(child.code, answer.code, 'starter needs a repair');
        const board = model(child.code, task, 500);
        for (const n of [505, 515, 525]) {
            board.event('A', task === 1 ? [] : [n]);
            assert.equal(board.level(), 0, 'starter returns with fan off');
        }
        // The supplied puzzle must fail at least one observable solution check.
        assert.throws(() => checkSolution(child.code, task, 500), assert.AssertionError);
    }
    for (const reference of [310, 500, 731]) checkSolution(answer.code, task, reference);
    console.log('PASS ' + stem);
}
console.log('PASS matching inventories, guided-starter faults, restart calibration, both hysteresis directions and recall.');
console.log('Scope: simulated analog samples, pin commands, display calls and requested pauses.');

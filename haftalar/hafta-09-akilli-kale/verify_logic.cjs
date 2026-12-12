#!/usr/bin/env node
// Run the actual lesson sources with a controlled sequence of P2 readings.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const stems = ['01-isik-dedektifi', '02-kale-bekcisi', '03-bozuk-hakem',
    '04-tek-gol', '05-kupa-maci', '06-macin-hakemi'];
const sample = n => 'P2=' + n;
const display = n => 'scoreboard=' + n;
const beep = 'tone:440/120';
const cup = 'leds:#####/#.#.#/.###./..#../.###.';

function readSource(folder, file) {
    const source = fs.readFileSync(path.join(__dirname, folder, file), 'utf8');
    const [card, code] = source.split('*/');
    return {card, code: code.trim()};
}

function board(code, task, empty) {
    const handlers = new Map();
    const trace = [];
    let samples = task === 1 ? [] : [empty];
    let duringPause;
    function register(event, fn) {
        assert.ok(!handlers.has(event), 'duplicate handler for ' + event);
        handlers.set(event, fn);
    }
    const context = vm.createContext({
        Button: {A: 'A', B: 'B'},
        input: {onButtonPressed: register},
        IconNames: {Yes: 'yes', No: 'no'},
        AnalogPin: {P0: 'P0', P2: 'P2'},
        pins: {
            analogReadPin(pin) {
                assert.equal(pin, 'P2');
                assert.ok(samples.length, 'unexpected sensor read');
                const n = samples.shift();
                trace.push(sample(n));
                return n;
            },
            analogSetPitchPin: pin => trace.push('pitch:' + pin),
        },
        music: {
            setBuiltInSpeakerEnabled: enabled => trace.push('internal:' + enabled),
            playTone: (hz, ms) => trace.push('tone:' + hz + '/' + ms),
        },
        basic: {
            forever: fn => register('tick', fn),
            showNumber: n => trace.push(display(n)),
            showIcon: icon => trace.push('icon:' + icon),
            showLeds(pattern) {
                const rows = pattern.trim().split('\n').map(row => row.replace(/\s/g, ''));
                trace.push('leds:' + rows.join('/'));
            },
            pause(ms) {
                trace.push('pause:' + ms);
                if (duringPause) {
                    const event = duringPause;
                    duringPause = undefined;
                    handlers.get(event)();
                }
            },
        },
    });
    vm.runInContext(code, context, {timeout: 1000});
    const expected = [];
    if ([2, 5, 6].includes(task)) expected.push('internal:false', 'pitch:P0');
    if (task >= 2) expected.push(sample(empty));
    if (task >= 5) expected.push(display(0));
    assert.deepEqual(trace, expected, 'startup, calibration and audio routing');
    const events = [null, ['A', 'B'], ['A', 'B'], ['A'], ['A'], ['tick'], ['A', 'B', 'tick']];
    assert.deepEqual([...handlers.keys()].sort(), events[task]);
    return {
        event(name, inputs = [], interrupt) {
            samples = inputs.slice();
            trace.length = 0;
            duringPause = interrupt;
            context.handler = handlers.get(name);
            vm.runInContext('handler()', context, {timeout: 1000});
            assert.equal(samples.length, 0, 'each supplied reading must be consumed exactly once');
            assert.equal(duringPause, undefined);
            return trace.slice();
        },
        value: variable => vm.runInContext(variable, context),
    };
}

function checkSolution(code, task, empty) {
    const game = board(code, task, empty);
    const dark = Math.floor(empty / 5);
    const half = Math.ceil(empty / 2);
    const bright = Math.ceil(empty * 3 / 4);
    if (task === 1) {
        assert.deepEqual(game.event('B'), [display(0)]);
        for (const n of [empty, dark, 0, 1023]) {
            assert.deepEqual(game.event('A', [n]), [sample(n), display(n)]);
            assert.deepEqual(game.event('B'), [display(n)]);
        }
    } else if (task === 2) {
        for (const n of [dark, half - 1, half, bright, empty]) {
            const icon = n < half ? 'icon:yes' : 'icon:no';
            assert.deepEqual(game.event('A', [n]), [sample(n), icon]);
            assert.deepEqual(game.event('B'), [beep]);
        }
    } else if (task <= 4) {
        // The same five observations count as three dark samples but only two goals.
        const trials = [
            [[empty, dark, dark, empty, dark], 3, 2],
            [[dark, dark, dark, dark, dark], 5, 1],
            [[half, half - 1, bright - 1, half, dark], 2, 1],
            [[dark, bright, dark, bright, dark], 3, 3],
            [[empty, half, bright - 1, empty, empty], 0, 0],
        ];
        for (const [values, shadows, goals] of trials) {
            const result = task === 3 ? shadows : goals;
            const expected = values.flatMap(n => [sample(n), 'pause:500']);
            assert.deepEqual(game.event('A', values), [...expected, display(result)]);
        }
    } else {
        function tick(input, score, latch, goal = false) {
            const expected = [sample(input)];
            if (goal) expected.push(display(score), beep);
            if (goal && score === 3) expected.push(cup);
            assert.deepEqual(game.event('tick', [input]), [...expected, 'pause:50']);
            assert.equal(game.value('skor'), score);
            assert.equal(game.value('topVar'), latch);
        }
        tick(half, 0, 0);
        tick(half - 1, 1, 1, true);
        for (const n of [dark, 0, half, bright - 1, dark]) tick(n, 1, 1);
        tick(bright, 1, 0);
        tick(bright - 1, 1, 0);
        tick(dark, 2, 1, true);
        if (task === 6) assert.deepEqual(game.event('B'), [display(2)]);
        tick(empty, 2, 0);
        tick(dark, 3, 1, true);
        for (let i = 0; i < 5; i++) assert.deepEqual(game.event('tick'), ['pause:50']);
        assert.equal(game.value('skor'), 3);
        if (task === 6) {
            assert.deepEqual(game.event('B'), [display(3), 'pause:500', cup]);
            // A new match during B's pause must prevent an old trophy from resurfacing.
            assert.deepEqual(game.event('B', [], 'A'), [display(3), 'pause:500', display(0)]);
            assert.deepEqual(game.event('B'), [display(0)]);
            tick(dark, 1, 1, true);
            assert.deepEqual(game.event('A'), [display(0)]);
            assert.equal(game.value('topVar'), 0);
            tick(empty, 0, 0);
            tick(dark, 1, 1, true);
        }
    }
    if (task > 1) assert.equal(game.value('bos'), empty, 'original light reference');
}

function inventory(code) {
    return code.split('\n').map(line => line.trim()).filter(Boolean).sort();
}
for (const [index, stem] of stems.entries()) {
    const task = index + 1;
    const start = readSource('etkinlikler', stem + '-cocuklar.js');
    const answer = readSource('cozumler', stem + '-cozum.js');
    assert.equal(start.card, answer.card);
    for (const empty of [40, 80, 17]) checkSolution(answer.code, task, empty);
    if (task === 6) {
        assert.equal(start.code, '', 'homework has only its task card');
    } else {
        assert.deepEqual(inventory(start.code), inventory(answer.code), 'move-only pieces');
        board(start.code, task, 40);
        assert.throws(() => checkSolution(start.code, task, 40), assert.AssertionError,
            'each starter must have an observable error');
    }
    console.log('PASS ' + stem);
}
console.log('PASS five move-only puzzles, one independent card, three light references.');
console.log('Scope: simulated P2 samples, button events, display, audio commands and pauses.');

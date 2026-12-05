const assert = require("node:assert/strict")
const fs = require("node:fs")
const path = require("node:path")
const vm = require("node:vm")

function openSource(folder, task) {
    const dir = path.join(__dirname, folder)
    const prefix = String(task).padStart(2, "0") + "-"
    const names = fs.readdirSync(dir).filter(name => name.startsWith(prefix) && name.endsWith(".js"))
    assert.equal(names.length, 1, folder + "/" + prefix)
    return fs.readFileSync(path.join(dir, names[0]), "utf8")
}

function executable(source) {
    return source.slice(source.indexOf("*/") + 2).trim()
}

function start(source, rolls = [], samples = []) {
    const log = []
    const buttons = new Map()
    let power = 0
    const emit = (...args) => log.push(args)
    let nextRoll = 0
    let nextSample = 0
    const api = {
        Button: { A: "A", B: "B" },
        DigitalPin: { P0: "P0" },
        AnalogPin: { P0: "P0", P1: "P1" },
        IconNames: { Heart: "Heart", SmallDiamond: "SmallDiamond", Yes: "Yes", No: "No" },
        basic: {
            showNumber: n => emit("number", n),
            showIcon: icon => emit("icon", icon),
            clearScreen: () => emit("clear"),
            pause: ms => emit("pause", ms, power)
        },
        input: {
            onButtonPressed(key, fn) {
                assert.ok(!buttons.has(key))
                buttons.set(key, fn)
            }
        },
        randint(low, high) {
            assert.deepEqual([low, high], [1, 6])
            assert.ok(nextRoll < rolls.length, "unexpected extra draw")
            const value = rolls[nextRoll++]
            emit("roll", value)
            return value
        },
        pins: {
            servoWritePin(pin, angle) {
                assert.equal(pin, "P0")
                emit("servo", angle)
            },
            digitalWritePin(pin, value) {
                assert.equal(pin, "P0")
                assert.ok(value === 0 || value === 1)
                power = value
                emit("fan", value)
            },
            analogReadPin(pin) {
                assert.equal(pin, "P1")
                assert.ok(nextSample < samples.length, "unexpected extra sensor reading")
                const value = samples[nextSample++]
                emit("read", value)
                return value
            }
        }
    }
    vm.runInNewContext(source, api, { timeout: 500 })
    return {
        startup: log.splice(0),
        press(key) {
            assert.ok(buttons.has(key), "missing button " + key)
            buttons.get(key)()
            return log.splice(0)
        }
    }
}

const number = n => ["number", n]
const roll = n => ["roll", n]
const read = n => ["read", n]
const fan = n => ["fan", n]
const servo = n => ["servo", n]
const icon = name => ["icon", name]
const pause = (ms, power = 0) => ["pause", ms, power]

// A scenario checks the complete observable trace for each press and startup.
function run(source, { rolls, samples, startup, events }) {
    const board = start(source, rolls, samples)
    assert.deepEqual(board.startup, startup)
    for (const [key, expected] of events) {
        assert.deepEqual(board.press(key), expected)
    }
}

function scenarios(task) {
    const simple = (startup, events) => [{ startup, events }]
    if (task === 1) return simple([number(3)], [["A", [number(4)]], ["A", [number(5)]]])
    if (task === 2) return simple([number(0)], [
        ["A", []], ["A", []], ["B", [number(2)]], ["B", [number(0)]], ["A", []], ["B", [number(1)]]
    ])
    if (task === 3 || task === 5) {
        return [1, 2, 3, 4, 5, 6].map(value => {
            if (task === 3) {
                const stamp = icon(value >= 5 ? "Yes" : "No")
                return {
                    rolls: [value], startup: [],
                    events: [["B", [icon("No")]], ["A", [roll(value), number(value)]], ["B", [stamp]], ["B", [stamp]]]
                }
            }
            return {
                rolls: [value], startup: [servo(90)],
                events: [["A", [roll(value), number(value), servo(value === 6 ? 135 : 45)]], ["B", [servo(90)]], ["B", [servo(90)]]]
            }
        })
    }
    if (task === 4 || task === 6) {
        const cases = []
        for (let first = 1; first <= 6; first++) {
            for (let last = 1; last <= 6; last++) {
                const rolls = [first, last]
                if (task === 4) {
                    const trace = rolls.flatMap(n => [roll(n), number(n), ["clear"], pause(500)])
                    trace.push(icon(last === 6 ? "Heart" : "SmallDiamond"))
                    cases.push({ rolls, startup: [], events: [["A", trace]] })
                } else {
                    const trace = rolls.flatMap(n => [
                        servo(90), pause(500), roll(n), number(n), servo(n < 4 ? 45 : 135), pause(500)
                    ])
                    trace.push(servo(90))
                    cases.push({ rolls, startup: [servo(90)], events: [["B", [number(0)]], ["A", trace], ["B", [number(last)]]] })
                }
            }
        }
        return cases
    }
    const cases = []
    for (const base of [350, 500]) {
        if (task === 7) {
            cases.push({
                samples: [base, base + 7, base - 4], startup: [read(base)],
                events: [["B", [number(base)]], ["A", [read(base + 7), number(7)]], ["A", [read(base - 4), number(-4)]], ["B", [number(base)]]]
            })
        }
        if (task === 8 || task === 9) {
            const hot = base + 20
            const cool = base + 19
            const rounds = [[cool, hot, hot + 10], [cool, cool, cool], [hot, hot, hot]]
            const events = []
            if (task === 9) events.push(["B", [number(base)]])
            for (const values of rounds) {
                const trace = []
                for (const value of values) {
                    trace.push(read(value))
                    if (task === 9 && value >= hot) trace.push(fan(1), pause(600, 1), fan(0))
                    trace.push(pause(task === 9 ? 400 : 1000))
                }
                if (task === 8) trace.push(number(values.filter(value => value >= hot).length))
                events.push(["A", trace])
                if (task === 9) events.push(["B", [number(values[2])]])
            }
            cases.push({ samples: [base, ...rounds.flat()], startup: task === 9 ? [fan(0), read(base)] : [read(base)], events })
        }
        if (task === 10) {
            // Separate expected outputs from the program. null means leave the output unchanged.
            const rounds = [
                { steps: [[15, null, 0], [20, 1, 1], [15, null, 1], [10, 0, 0]], count: 1 },
                { steps: [[11, null, 0], [19, null, 0], [12, null, 0], [18, null, 0]], count: 0 },
                { steps: [[9, 0, 0], [25, 1, 1], [20, 1, 1], [19, null, 1]], count: 2 }
            ]
            const samples = [base]
            const events = [["B", [number(0)]]]
            for (const { steps, count } of rounds) {
                const trace = []
                for (const [delta, command, power] of steps) {
                    samples.push(base + delta)
                    trace.push(read(base + delta))
                    if (command !== null) trace.push(fan(command))
                    trace.push(pause(1000, power))
                }
                trace.push(fan(0), number(count))
                events.push(["A", trace], ["B", [number(count)]])
            }
            cases.push({ samples, startup: [fan(0), read(base)], events })
        }
    }
    return cases
}

let total = 0
for (let task = 1; task <= 10; task++) {
    const starter = openSource("etkinlikler", task)
    const solution = openSource("cozumler", task)
    const expected = scenarios(task)
    assert.ok(expected.length > 0)
    for (const scenario of expected) run(solution, scenario)
    total += expected.length
    if (task === 10) {
        assert.equal(executable(starter), "")
    } else {
        const inventory = source => executable(source).split(/\r?\n/).map(line => line.trim()).filter(Boolean).sort()
        assert.deepEqual(inventory(starter), inventory(solution), "move-only inventory, task " + task)
        assert.notEqual(executable(starter), executable(solution))
        assert.throws(() => expected.forEach(scenario => run(starter, scenario)), assert.AssertionError, "starter should miss a target in task " + task)
    }
}
console.log("PASS: 10 solutions, " + total + " scenarios, 9 move-only starters and 1 independent card.")

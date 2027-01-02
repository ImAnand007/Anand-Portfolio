import assert from 'node:assert/strict';
import test from 'node:test';
import { runLate } from '../projects/lifeos/plan.js';
import { conflicts, fresh, task } from '../projects/lifeos/store.js';

const date = '2026-12-26';

function schedule(...times) {
    const day = fresh();
    day.tasks = times.map(time => task({ title: time, date, time, minutes: 30 }));
    return day;
}

test('a task that cannot move past midnight keeps its slot', () => {
    const day = schedule('23:00', '23:30');
    assert.equal(runLate(day, date, 22 * 60), 0);
    assert.deepEqual(day.tasks.map(t => t.time), ['23:00', '23:30']);
    assert.deepEqual(conflicts(day, date), []);
});

test('a blocked chain leaves independent moves intact', () => {
    const day = schedule('22:30', '18:00', '23:00', '23:30');
    assert.equal(runLate(day, date, 17 * 60), 1);
    assert.deepEqual(day.tasks.map(t => t.time), ['22:30', '18:30', '23:00', '23:30']);
    assert.deepEqual(conflicts(day, date), []);
});

test('a fixed event can force a task to keep part of an earlier proposed slot', () => {
    const day = schedule('21:45', '22:30');
    day.tasks[1].minutes = 45;
    day.events.push({ id: 'meeting', date, time: '23:15', minutes: 45 });
    assert.equal(runLate(day, date, 21 * 60), 0);
    assert.deepEqual(day.tasks.map(t => t.time), ['21:45', '22:30']);
    assert.deepEqual(conflicts(day, date), []);
});

test('consecutive tasks can use vacated slots and skip a fixed event', () => {
    const day = schedule('09:00', '09:30');
    day.events.push({ id: 'meeting', date, time: '10:00', minutes: 45 });
    assert.equal(runLate(day, date, 8 * 60), 2);
    assert.deepEqual(day.tasks.map(t => t.time), ['09:30', '10:45']);
    assert.equal(day.events[0].time, '10:00');
    assert.deepEqual(conflicts(day, date), []);
});

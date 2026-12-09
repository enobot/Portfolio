import assert from "node:assert/strict";
import test from "node:test";
import { projectInView, tabIndexForKey } from "./projectTabs.js";

test("arrow keys move to the next and previous tab", () => {
  assert.equal(tabIndexForKey("ArrowRight", 0, 6), 1);
  assert.equal(tabIndexForKey("ArrowLeft", 3, 6), 2);
});

test("arrow keys wrap around at either end", () => {
  assert.equal(tabIndexForKey("ArrowRight", 5, 6), 0);
  assert.equal(tabIndexForKey("ArrowLeft", 0, 6), 5);
});

test("Home and End go to the first and last tab", () => {
  assert.equal(tabIndexForKey("Home", 4, 6), 0);
  assert.equal(tabIndexForKey("End", 1, 6), 5);
});

test("other keys, and an empty tab row, are left alone", () => {
  assert.equal(tabIndexForKey("Enter", 2, 6), -1);
  assert.equal(tabIndexForKey("ArrowDown", 2, 6), -1);
  assert.equal(tabIndexForKey("ArrowRight", 0, 0), -1);
});

// Six projects, 500px apart, in a 600px window onto 3000px of content.
const tops = [80, 580, 1080, 1580, 2080, 2580];

test("at the top of the page the first project is in view", () => {
  assert.equal(projectInView(tops, 0, 600, 3000), 0);
});

test("a project is in view once its top reaches the top of the scroller", () => {
  assert.equal(projectInView(tops, 1080, 600, 3000), 2);
  assert.equal(projectInView(tops, 1060, 600, 3000), 2, "within the 24px gap");
  assert.equal(projectInView(tops, 1050, 600, 3000), 1, "still short of the gap");
});

test("scrolled to the bottom, the last project is in view", () => {
  assert.equal(projectInView(tops, 2400, 600, 3000), 5);
});

test("a page too short to scroll keeps the first project in view", () => {
  assert.equal(projectInView([0, 100], 0, 600, 600), 0);
});

test("no projects means nothing is in view", () => {
  assert.equal(projectInView([], 0, 600, 600), -1);
});

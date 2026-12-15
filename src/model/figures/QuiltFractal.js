// https://fractaltales.blogspot.com/2013/08/self-similar-fractals-quilts-and.html

import AbstractFigure from './AbstractFigure.js';
import { LinkedList, Point } from '../data_structures/DataStructureIndex.js';

const CENTER_SCALE = Math.SQRT1_2;
const TILT = Math.PI / 4;
const COLOURS = [
  '#afff14',
  '#5eea5a',
  '#14d6a0',
  '#17b5d8',
  '#4b8cff',
  '#8a63ff',
  '#c04dff',
  '#ff4fd8',
];

class QuiltFractal extends AbstractFigure {
  constructor(width, height, recursionDepth, origin) {
    super(width, height, 8, origin, true);
  }

  // k: how many times this square has been tilted by its ancestors.
  set(x, y, w, h, ls = new LinkedList(), r = 0, k = 0) {
    let l = Math.min(w, h);
    let colour = COLOURS[Math.min(k, COLOURS.length - 1)];
    let p = new Point(x, y, l, l, null, false, colour);
    p.rotate(k * TILT);

    if (r >= this.recursionDepth) {
      ls.add(p);
      return ls;
    }

    let cx = x + l / 2;
    let cy = y + l / 2;

    // Each corner square shares a vertex with this (tilted) square, and
    // its centre is a quarter of the way from that vertex towards our
    // centre.
    let lc = l / 4;
    for (let [vx, vy] of p.getVertices()) {
      let qx = vx + (cx - vx) / 4;
      let qy = vy + (cy - vy) / 4;
      ls = this.set(qx - lc / 2, qy - lc / 2, lc, lc, ls, r + 1, k);
    }

    // Middle square: same centre, smaller, one more tilt.
    let lm = l * CENTER_SCALE;
    return this.set(cx - lm / 2, cy - lm / 2, lm, lm, ls, r + 1, k + 1);
  }

  getTitle() {
    return 'Some Fractal Quilt';
  }
}

export default QuiltFractal;

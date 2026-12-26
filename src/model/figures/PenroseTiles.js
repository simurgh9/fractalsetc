import AbstractFigure from './AbstractFigure.js';
import { LinkedList, Point } from '../data_structures/DataStructureIndex.js';

const INV_PHI = (Math.sqrt(5) - 1) / 2;

class PenroseTiles extends AbstractFigure {
  constructor(width, height, recursionDepth, origin) {
    super(width, height, recursionDepth, origin, true);
  }

  set(x, y, w, h, ls = new LinkedList(), r = 0) {
    let n = 10 + 1;
    let radius = Math.min(w, h) / 2;
    let circle = [];
    for (const t of this.linspace(-Math.PI / 2, (3 * Math.PI) / 2, n))
      circle.push([radius * Math.cos(t), radius * Math.sin(t)]);
    for (let i = 0; i < circle.length - 1; i++) {
      let A = [circle[i][0], circle[i][1]];
      let B = [circle[i + 1][0], circle[i + 1][1]];
      let C = [x, y];
      if (i % 2 === 0) [A, B] = [B, A];
      this.rim = [A, B];
      this.split(A, B, C, ls, r);
    }
    return ls;
  }

  split(A, B, C, ls, r = 0, golden = true) {
    if (r >= this.recursionDepth) {
      if (!this.onCircumference([A, B])) {
        let hoya = '#2F4A2C';
        let color = golden ? '#EFE1C4' : '#C4664A';
        let verts = [[...A], [...C], [...B], [...C]];
        let corners = [[...A], [...B], [...C]];
        // added outline first, so it is painted on top
        ls.add(new Point(A[0], A[1], null, null, verts, false, hoya, null, 3));
        ls.add(new Point(A[0], A[1], null, null, corners, true, color));
      }
    } else if (golden) {
      let P = this.goldenCut(C, A);
      this.split(P, A, B, ls, r + 1);
      this.split(B, C, P, ls, r + 1, false);
    } else {
      let Q = this.goldenCut(A, C);
      let R = this.goldenCut(A, B);
      this.split(B, C, R, ls, r + 1, false);
      this.split(R, A, Q, ls, r + 1, false);
      this.split(Q, C, R, ls, r + 1);
    }
  }

  goldenCut(from, to) {
    return [
      from[0] + (to[0] - from[0]) * INV_PHI,
      from[1] + (to[1] - from[1]) * INV_PHI,
    ];
  }

  onCircumference(points) {
    for (const p of points) {
      let cross =
        (this.rim[1][0] - this.rim[0][0]) * (p[1] - this.rim[0][1]) -
        (this.rim[1][1] - this.rim[0][1]) * (p[0] - this.rim[0][0]);
      if (Math.abs(cross) >= 1e-6) return false;
    }
    return true;
  }

  getTitle() {
    return 'Penrose Tiling';
  }
}

export default PenroseTiles;

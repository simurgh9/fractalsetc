// https://www.youtube.com/watch?v=FmZN1ors__s
import AbstractFigure from './AbstractFigure.js';
import { LinkedList, Point } from '../data_structures/DataStructureIndex.js';

const MAX_DEPTH = 500;

class RowettGrandIllusions extends AbstractFigure {
  constructor(width, height, recursionDepth, origin) {
    super(width, height, MAX_DEPTH, origin, false);
    this.random = null;
  }
  
  set(x, y, w, h, ls = new LinkedList(), r = 0) {
    let c = 1, a = -1, b = -1;
    let doneness = this.recursionDepth / MAX_DEPTH;
    this.cacheRandomPoint();
    for (let i = 0; i < this.random.length; i++) {
      a = this.random[i][0] * (w - c);
      b = this.random[i][1] * (h - c);
      let layer1 = new Point(a, b, c, c, null, 'white', 'white');
      let layer2 = new Point(a, b, c, c, null, 'white', 'white');
      layer2.rotate(doneness * (Math.PI / 32), [w / 2, h / 2]);
      ls.add(layer1);
      ls.add(layer2);
    }
    return ls;
  }

  cacheRandomPoint() {
    if (this.random == null) {
      let length = Math.floor(0.0015 * this.width * this.height);
      this.random = new Array(length);
      for (let i = 0; i < this.random.length; i++)
        this.random[i] = [Math.random(), Math.random()];
    }
  }
  
  getTitle() {
    return 'Rowett Grand Illusions';
  }
}

export default RowettGrandIllusions;

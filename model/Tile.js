export class Tile {
  col;
  row;
  leftNb;
  rightNb;
  upNb;
  downNb;
  constructor(col, row) {
    this.col = col;
    this.row = row;
  }

  getPosition() {
    return { col: this.col, row: this.row };
  }

  setUpNb(nb) {
    this.upNb = nb;
  }
  setDownNb(nb) {
    this.downNb = nb;
  }
  setRightNb(nb) {
    this.rightNb = nb;
  }
  setLeftNb(nb) {
    this.leftNb = nb;
  }

  getNeighbours() {
    return [this.upNb, this.leftNb, this.rightNb, this.downNb].filter(Boolean);
  }
}

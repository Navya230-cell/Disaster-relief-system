class RBNode {
  constructor(key, value, color = "RED") {
    this.key = key;
    this.value = value;
    this.color = color;
    this.left = null;
    this.right = null;
    this.parent = null;
  }
}

class RedBlackTree {
  constructor() {
    this.NIL = new RBNode(null, null, "BLACK");
    this.root = this.NIL;
  }

  leftRotate(x) {
    const y = x.right;
    x.right = y.left;

    if (y.left !== this.NIL) {
      y.left.parent = x;
    }

    y.parent = x.parent;

    if (x.parent === null) {
      this.root = y;
    } else if (x === x.parent.left) {
      x.parent.left = y;
    } else {
      x.parent.right = y;
    }

    y.left = x;
    x.parent = y;
  }

  rightRotate(y) {
    const x = y.left;
    y.left = x.right;

    if (x.right !== this.NIL) {
      x.right.parent = y;
    }

    x.parent = y.parent;

    if (y.parent === null) {
      this.root = x;
    } else if (y === y.parent.right) {
      y.parent.right = x;
    } else {
      y.parent.left = x;
    }

    x.right = y;
    y.parent = x;
  }

  insert(key, value) {
    const node = new RBNode(key, value);
    node.left = this.NIL;
    node.right = this.NIL;

    let y = null;
    let x = this.root;

    while (x !== this.NIL) {
      y = x;
      if (node.key < x.key) {
        x = x.left;
      } else {
        x = x.right;
      }
    }

    node.parent = y;

    if (y === null) {
      this.root = node;
    } else if (node.key < y.key) {
      y.left = node;
    } else {
      y.right = node;
    }

    if (node.parent === null) {
      node.color = "BLACK";
      return;
    }

    if (node.parent.parent === null) {
      return;
    }

    this.fixInsert(node);
  }

  fixInsert(k) {
    while (k.parent && k.parent.color === "RED") {
      if (k.parent === k.parent.parent.right) {
        const u = k.parent.parent.left;
        if (u.color === "RED") {
          u.color = "BLACK";
          k.parent.color = "BLACK";
          k.parent.parent.color = "RED";
          k = k.parent.parent;
        } else {
          if (k === k.parent.left) {
            k = k.parent;
            this.rightRotate(k);
          }
          k.parent.color = "BLACK";
          k.parent.parent.color = "RED";
          this.leftRotate(k.parent.parent);
        }
      } else {
        const u = k.parent.parent.right;
        if (u.color === "RED") {
          u.color = "BLACK";
          k.parent.color = "BLACK";
          k.parent.parent.color = "RED";
          k = k.parent.parent;
        } else {
          if (k === k.parent.right) {
            k = k.parent;
            this.leftRotate(k);
          }
          k.parent.color = "BLACK";
          k.parent.parent.color = "RED";
          this.rightRotate(k.parent.parent);
        }
      }

      if (k === this.root) {
        break;
      }
    }
    this.root.color = "BLACK";
  }

  search(key) {
    let current = this.root;

    while (current !== this.NIL && current.key !== key) {
      if (key < current.key) {
        current = current.left;
      } else {
        current = current.right;
      }
    }

    return current !== this.NIL ? current.value : null;
  }

  inorder(node = this.root, result = []) {
    if (node !== this.NIL) {
      this.inorder(node.left, result);
      result.push({ key: node.key, value: node.value });
      this.inorder(node.right, result);
    }
    return result;
  }
}

module.exports = RedBlackTree;
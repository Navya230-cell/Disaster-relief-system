class BinomialNode {
  constructor(key, value) {
    this.key = key;
    this.value = value;
    this.degree = 0;
    this.parent = null;
    this.child = null;
    this.sibling = null;
  }
}

class BinomialHeap {
  constructor() {
    this.head = null;
  }

  mergeRootLists(h1, h2) {
    if (!h1) return h2;
    if (!h2) return h1;

    let head = null;
    let tail = null;
    let a = h1;
    let b = h2;

    if (a.degree <= b.degree) {
      head = a;
      a = a.sibling;
    } else {
      head = b;
      b = b.sibling;
    }

    tail = head;

    while (a && b) {
      if (a.degree <= b.degree) {
        tail.sibling = a;
        a = a.sibling;
      } else {
        tail.sibling = b;
        b = b.sibling;
      }
      tail = tail.sibling;
    }

    tail.sibling = a || b;
    return head;
  }

  linkTrees(minNodeTree, other) {
    other.parent = minNodeTree;
    other.sibling = minNodeTree.child;
    minNodeTree.child = other;
    minNodeTree.degree++;
  }

  union(otherHeap) {
    this.head = this.mergeRootLists(this.head, otherHeap.head);
    if (!this.head) return;

    let prev = null;
    let curr = this.head;
    let next = curr.sibling;

    while (next) {
      if (
        curr.degree !== next.degree ||
        (next.sibling && next.sibling.degree === curr.degree)
      ) {
        prev = curr;
        curr = next;
      } else {
        if (curr.key >= next.key) {
          curr.sibling = next.sibling;
          this.linkTrees(curr, next);
        } else {
          if (!prev) {
            this.head = next;
          } else {
            prev.sibling = next;
          }
          this.linkTrees(next, curr);
          curr = next;
        }
      }
      next = curr.sibling;
    }
  }

  insert(key, value) {
    const newHeap = new BinomialHeap();
    newHeap.head = new BinomialNode(key, value);
    this.union(newHeap);
  }

  getMax() {
    if (!this.head) return null;

    let maxNode = this.head;
    let current = this.head.sibling;

    while (current) {
      if (current.key > maxNode.key) {
        maxNode = current;
      }
      current = current.sibling;
    }

    return maxNode;
  }

  extractMax() {
    if (!this.head) return null;

    let maxPrev = null;
    let maxNode = this.head;
    let prev = null;
    let curr = this.head;

    while (curr) {
      if (curr.key > maxNode.key) {
        maxNode = curr;
        maxPrev = prev;
      }
      prev = curr;
      curr = curr.sibling;
    }

    if (maxPrev) {
      maxPrev.sibling = maxNode.sibling;
    } else {
      this.head = maxNode.sibling;
    }

    let child = maxNode.child;
    let reversed = null;

    while (child) {
      const next = child.sibling;
      child.sibling = reversed;
      child.parent = null;
      reversed = child;
      child = next;
    }

    const newHeap = new BinomialHeap();
    newHeap.head = reversed;
    this.union(newHeap);

    return { priority: maxNode.key, value: maxNode.value };
  }

  toArray() {
    const result = [];

    const traverse = (node) => {
      while (node) {
        result.push({ priority: node.key, value: node.value });
        if (node.child) traverse(node.child);
        node = node.sibling;
      }
    };

    traverse(this.head);
    return result.sort((a, b) => b.priority - a.priority);
  }
}

module.exports = BinomialHeap;

export const dsOptions = [
    { id: 'stack', name: 'Stack (Pila)', icon: 'Layers' },
    { id: 'queue', name: 'Queue (Cola)', icon: 'ArrowRight' },
    { id: 'linkedlist', name: 'Linked List (Lista Enlazada)', icon: 'Link' },
    { id: 'binarytree', name: 'Binary Tree (Árbol Binario)', icon: 'GitMerge' },
    { id: 'graph', name: 'Graph (Grafo)', icon: 'Share2' },
];

export const pseudocode = {
    stack: {
        push: [
            "stack.push(value)",
            "top = top + 1",
            "array[top] = value"
        ],
        pop: [
            "if stack.isEmpty(): return error",
            "value = array[top]",
            "top = top - 1",
            "return value"
        ]
    },
    queue: {
        enqueue: [
            "queue.enqueue(value)",
            "rear = (rear + 1) % size",
            "array[rear] = value"
        ],
        dequeue: [
            "if queue.isEmpty(): return error",
            "value = array[front]",
            "front = (front + 1) % size",
            "return value"
        ]
    },
    linkedlist: {
        insert: [
            "newNode = new Node(value)",
            "newNode.next = head",
            "head = newNode"
        ]
    },
    binarytree: {
        insert: [
            "if root is null: root = newNode",
            "else: insertRecursive(root, newNode)",
            "// Traversal for visual order"
        ]
    }
};

export const implementations = {
    stack: {
        javascript: `class Stack {
  constructor() {
    this.items = [];
  }
  push(element) {
    this.items.push(element);
  }
  pop() {
    if (this.isEmpty()) return "Underflow";
    return this.items.pop();
  }
  isEmpty() {
    return this.items.length === 0;
  }
}`,
        python: `class Stack:
  def __init__(self):
    self.items = []
  def push(self, item):
    self.items.append(item)
  def pop(self):
    if not self.is_empty():
      return self.items.pop()
    return "Underflow"
  def is_empty(self):
    return len(self.items) == 0`
    },
    queue: {
        javascript: `class Queue {
  constructor() {
    this.items = [];
  }
  enqueue(element) {
    this.items.push(element);
  }
  dequeue() {
    if (this.isEmpty()) return "Underflow";
    return this.items.shift();
  }
  isEmpty() {
    return this.items.length === 0;
  }
}`,
        python: `from collections import deque
class Queue:
  def __init__(self):
    self.items = deque()
  def enqueue(self, item):
    self.items.append(item)
  def dequeue(self):
    if self.items:
      return self.items.popleft()
    return "Underflow"`
    },
    linkedlist: {
        javascript: `class Node {
  constructor(val) {
    this.val = val;
    this.next = null;
  }
}
class LinkedList {
  constructor() {
    this.head = null;
  }
  insertAtHead(val) {
    const newNode = new Node(val);
    newNode.next = this.head;
    this.head = newNode;
  }
}`,
        python: `class Node:
  def __init__(self, val):
    self.val = val
    self.next = None
class LinkedList:
  def __init__(self):
    self.head = None
  def insert_at_head(self, val):
    new_node = Node(val)
    new_node.next = self.head
    self.head = new_node`
    },
    binarytree: {
        javascript: `class Node {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
  }
}
function insert(node, val) {
  if (node === null) return new Node(val);
  if (val < node.val) node.left = insert(node.left, val);
  else node.right = insert(node.right, val);
  return node;
}`,
        python: `class Node:
  def __init__(self, val):
    self.val = val
    self.left = None
    self.right = None
def insert(root, val):
  if root is None:
    return Node(val)
  if val < root.val:
    root.left = insert(root.left, val)
  else:
    root.right = insert(root.right, val)
  return root`
    }
};

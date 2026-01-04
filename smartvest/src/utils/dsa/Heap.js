import { Root } from "postcss";

/**
 * A generalized Binary Heap implementation that can function as a
 * Max-Heap or Min-Heap based on the provided comparator.
 */
export class Heap {
    constructor(comparator = (a, b) => a - b) {
        // The array representation of the binary heap. Imdex 0 is unused for easier calculation.
        this.heap = [];
        // The comparator function defines the priority logic.
        // For Min-Heap: (a, b) => a-b (smaller number has higher priority)
        // For Max-Heap: (a, b) => b - a (larger number has higher priority)
        this.comparator = comparator;
    }

    // 0(1) - Get size of the heap
    size() {
        return this.heap.length;
    }

    // 0(1) this returns the topmost element without deleting it
    peek() {
        return this.size() === 0 ? null : this.heap[0];
    }

    // 0(log N) - Core insertion method
    insert(value) {
        this.heap.push(value);
        this.bubbleUp();
    }

    // 0(log N) - Core extraction method
    extract() {
        if(this.size() === 0) return null;
        if(this.size() === 1) return this.heap.pop();

        const root = this.heap[0];
        // Move the last element to the root position
        this.heap[0] = this.heap.pop();
        this.bubbleDown();
        return root;
    }

    // 0(log N) - Moves the new element up to its correct position
    bubbleUp() {
        let index = this.size() - 1;
        while (index > 0) {
            let parentIndex = Math.floor((index - 1) / 2);

            // Check if the child has a higher priority than the parent based on the comparator
            if(this.comparator(this.heap[index], this.heap[parentIndex]) < 0) {
                // Swap if child has higher priority
                [this.heap[index], this.heap[parentIndex]] = [this.heap[parentIndex], this.heap[index]];
                index = parentIndex;
            } else {
                break;
            }
        }
    }

    // 0(log N) - Moves the new root element dowwn to its correct position
    bubbleDown() {
        let index = 0;
        const lastIndex = this.size() - 1;

        while (true) {
            let leftChildIndex = 2 * index + 1;
            let rightChildIndex = 2 * index + 2;
            let highestPriorityIndex = index;

            // Find the child with the highest priority (Max-Heap: largest; Min-Heap: smallest)

            // Check left child
            if(leftChildIndex <= lastIndex &&
                this.comparator(this.heap[leftChildIndex], this.heap[highestPriorityIndex]) < 0) {
                    highestPriorityIndex = leftChildIndex;
            }

            // Check right child
            if(rightChildIndex <= lastIndex && this.comparator(this.heap[rightChildIndex], this.heap[highestPriorityIndex]) < 0) {
                highestPriorityIndex = rightChildIndex;
            }

            // If the current element is not the highest priority, swap and continue down
            if(highestPriorityIndex !== index) {
                [this.heap[index], this.heap[highestPriorityIndex]] = [this.heap[highestPriorityIndex], this.heap[index]];
                index = highestPriorityIndex;
            } else {
                break;
            }
        }
    }
}
import React from 'react';

function diff(oldComponent, newComponent) {
  const diffs = [];

  // Check if the components have the same type
  if (oldComponent.type !== newComponent.type) {
    diffs.push(`Type: ${oldComponent.type} -> ${newComponent.type}`);
  }

  // Check if the components are functional components or class components
  if (typeof oldComponent.type === 'function') {
    // Diff the props of the components
    const propsDiff = diffProps(oldComponent.props, newComponent.props);

    // Check if the props have changed
    if (propsDiff !== null) {
      diffs.push(`Props: ${JSON.stringify(propsDiff)}`);
    }

    // Diff the children of the components
    const childrenDiff = diffChildren(oldComponent.props.children, newComponent.props.children);

    // Check if the children have changed
    if (childrenDiff.length > 0) {
      diffs.push(`Children: ${childrenDiff.join(', ')}`);
    }

    return diffs.join('\n');
  }

  // Components are DOM elements
  // Diff the props of the components
  const propsDiff = diffProps(oldComponent.props, newComponent.props);

  // Check if the props have changed
  if (propsDiff !== null) {
    diffs.push(`Props: ${JSON.stringify(propsDiff)}`);
  }

  return diffs.join('\n');
}

function diffProps(oldProps, newProps) {
  const propsDiff = {};

  // Find props that are only in the old component
  for (const prop in oldProps) {
    if (!(prop in newProps)) {
      propsDiff[prop] = undefined;
    }
  }

  // Find props that are only in the new component or have different values
  for (const prop in newProps) {
    if (oldProps[prop] !== newProps[prop]) {
      propsDiff[prop] = newProps[prop];
    }
  }

  return Object.keys(propsDiff).length > 0 ? propsDiff : null;
}

function diffChildren(oldChildren, newChildren) {
  const childrenDiff = [];

  // Find children that are only in the old component
  for (let i = 0; i < oldChildren.length; i++) {
    if (i >= newChildren.length) {
      childrenDiff.push(`Remove child at index ${i}`);
    }
  }

  // Find children that are only in the new component or have changed
  for (let i = 0; i < newChildren.length; i++) {
    if (i >= oldChildren.length) {
      childrenDiff.push(`Add child at index ${i}`);
    } else {
      const childDiff = diff(oldChildren[i], newChildren[i]);

      if (childDiff) {
        childrenDiff.push(`Child at index ${i}:\n${childDiff}`);
      }
    }
  }

  return childrenDiff;
}

const current = <span>"https://google.com"</span>;
const updated = <span>"https://google.com"</span>;

const differences = diff(current, updated);
console.log(differences);
